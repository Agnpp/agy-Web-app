import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  Check,
  Globe,
  HelpCircle,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
  Volume2,
  VolumeX,
  Waves
} from 'lucide-react';
import {
  BOARD_STATUS_TRANSLATIONS,
  LOCALES,
  SOUND_MENU_TRANSLATIONS,
  TRANSLATIONS,
  detectInitialLocale,
  type LocaleCode
} from './i18n/translations';
import {
  PopPopCanvas,
  type GameSnapshot,
  type PopPopCanvasHandle
} from './game/PopPopCanvas';
import {
  AI_GIRL_MAP,
  LEVEL_SPECS,
  loadSavedLineup,
  saveLineupPreference,
  type AiGirlId
} from './game/aiGirls';
import {
  SOUND_PACK_IDS,
  soundEngine,
  type SoundPackId
} from './game/audio';
import { AiGirlToken } from './components/AiGirlToken';
import { LineupModal } from './components/LineupModal';
import { LeaderboardSheet } from './components/LeaderboardSheet';
import { GameOverModal } from './components/GameOverModal';
import { EvolutionModal } from './components/EvolutionModal';
import {
  fetchGlobalLeaderboard,
  fetchMyProfile,
  loadLocalBest,
  loadLocalNickname,
  loadLocalRuns,
  saveGameResult,
  updatePlayerNickname,
  type GameRunRecord,
  type LeaderboardEntry
} from './api/scores';

const INITIAL_SNAPSHOT: GameSnapshot = {
  score: 0,
  currentLevelIndex: 0,
  nextLevelIndex: 1,
  highestLevel: 0,
  ultimateCount: 0,
  maxCombo: 0,
  merges: 0,
  tideEnergy: 100,
  canSwap: true,
  isGameOver: false,
  dangerRatio: 0
};

const CACHE_TTL_MS = 60_000;

export function App() {
  const [locale, setLocale] = useState<LocaleCode>(() => detectInitialLocale());
  const [lineup, setLineup] = useState<AiGirlId[]>(() => loadSavedLineup());
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [soundMenuOpen, setSoundMenuOpen] = useState(false);
  const [soundPack, setSoundPack] = useState<SoundPackId>(() => soundEngine.getPack());
  const [muted, setMuted] = useState(() => soundEngine.isMuted());
  const [snapshot, setSnapshot] = useState<GameSnapshot>(INITIAL_SNAPSHOT);
  const [bestScore, setBestScore] = useState<number>(() => loadLocalBest());
  const [displayName, setDisplayName] = useState<string>(() => loadLocalNickname());
  const [toast, setToast] = useState<string | null>(null);

  const [lineupOpen, setLineupOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [gameOverSnap, setGameOverSnap] = useState<GameSnapshot | null>(null);

  const [globalEntries, setGlobalEntries] = useState<LeaderboardEntry[]>([]);
  const [myGlobalRank, setMyGlobalRank] = useState<number | null>(null);
  const [globalLoading, setGlobalLoading] = useState(false);
  const [globalLoadFailed, setGlobalLoadFailed] = useState(false);
  const [myRuns, setMyRuns] = useState<GameRunRecord[]>(() => loadLocalRuns());
  const [myRunsLoading, setMyRunsLoading] = useState(false);
  const [myRunsLoadFailed, setMyRunsLoadFailed] = useState(false);

  const [savingRun, setSavingRun] = useState(false);
  const [savedRun, setSavedRun] = useState(false);
  const [syncedCloud, setSyncedCloud] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const canvasRef = useRef<PopPopCanvasHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const soundMenuRef = useRef<HTMLDivElement | null>(null);

  // Caching, in-flight deduplication, and race-safe nickname guards
  const hasExplicitNameRef = useRef<boolean>(Boolean(loadLocalNickname()));
  const renameSeqRef = useRef<number>(0);
  const profileInFlightRef = useRef<Promise<void> | null>(null);
  const globalFetchedAtRef = useRef<number>(0);
  const globalInFlightRef = useRef<Promise<void> | null>(null);
  const globalSeqRef = useRef<number>(0);
  const runsFetchedAtRef = useRef<number>(0);
  const runsInFlightRef = useRef<Promise<void> | null>(null);
  const runsSeqRef = useRef<number>(0);

  const t = TRANSLATIONS[locale];
  const soundCopy = SOUND_MENU_TRANSLATIONS[locale];
  const boardStatusCopy = BOARD_STATUS_TRANSLATIONS[locale];
  const bossCharId = lineup[11] || 'ai-12';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = `${t.appTitle} · ${t.appSubtitle}`;
    try {
      window.localStorage.setItem('fatfish_pop_lang', locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale, t.appSubtitle, t.appTitle]);

  useEffect(() => {
    if (!langMenuOpen && !soundMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (langMenuOpen && langMenuRef.current && !langMenuRef.current.contains(target)) {
        setLangMenuOpen(false);
      }
      if (soundMenuOpen && soundMenuRef.current && !soundMenuRef.current.contains(target)) {
        setSoundMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setSoundMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [langMenuOpen, soundMenuOpen]);

  // Initial lightweight profile fetch (1 Firestore read; skips Top 50 & 50-run history)
  const loadMyProfileOnly = useCallback(async () => {
    if (profileInFlightRef.current) return profileInFlightRef.current;
    const seqAtStart = renameSeqRef.current;
    const req = (async () => {
      try {
        const p = await fetchMyProfile({ includeRuns: false });
        setBestScore((prev) => Math.max(prev, p.bestScore));
        if (renameSeqRef.current === seqAtStart && p.displayName) {
          setDisplayName(p.displayName);
          if (p.hasCustomName) {
            hasExplicitNameRef.current = true;
          }
        }
      } catch {
        // Offline / network error: continue seamlessly with local best score & nickname
      } finally {
        profileInFlightRef.current = null;
      }
    })();
    profileInFlightRef.current = req;
    return req;
  }, []);

  const loadGlobalLeaderboard = useCallback(
    async (options?: { force?: boolean; bypassServerCache?: boolean }) => {
      const force = Boolean(options?.force);
      const bypassServerCache = Boolean(options?.bypassServerCache);
      const isFresh =
        globalFetchedAtRef.current > 0 && Date.now() - globalFetchedAtRef.current < CACHE_TTL_MS;
      if (!force && isFresh) return;
      if (!force && globalInFlightRef.current) return globalInFlightRef.current;

      const reqSeq = ++globalSeqRef.current;
      const req = (async () => {
        setGlobalLoading(true);
        setGlobalLoadFailed(false);
        try {
          const board = await fetchGlobalLeaderboard({ forceRefresh: bypassServerCache });
          if (globalSeqRef.current !== reqSeq) return;
          setGlobalEntries(board.entries);
          setMyGlobalRank(board.myRank);
          globalFetchedAtRef.current = Date.now();
          setGlobalLoadFailed(false);
        } catch {
          if (globalSeqRef.current !== reqSeq) return;
          setGlobalLoadFailed(true);
        } finally {
          if (globalSeqRef.current === reqSeq) {
            setGlobalLoading(false);
            globalInFlightRef.current = null;
          }
        }
      })();
      globalInFlightRef.current = req;
      return req;
    },
    []
  );

  const loadMyHistory = useCallback(async (options?: { force?: boolean }) => {
    const force = Boolean(options?.force);
    const isFresh =
      runsFetchedAtRef.current > 0 && Date.now() - runsFetchedAtRef.current < CACHE_TTL_MS;
    if (!force && isFresh) return;
    if (!force && runsInFlightRef.current) return runsInFlightRef.current;

    const reqSeq = ++runsSeqRef.current;
    const seqAtStart = renameSeqRef.current;
    const req = (async () => {
      setMyRunsLoading(true);
      setMyRunsLoadFailed(false);
      try {
        const p = await fetchMyProfile({ includeRuns: true });
        if (runsSeqRef.current !== reqSeq) return;
        setMyRuns(p.runs);
        setBestScore((prev) => Math.max(prev, p.bestScore));
        if (renameSeqRef.current === seqAtStart && p.displayName) {
          setDisplayName(p.displayName);
          if (p.hasCustomName) {
            hasExplicitNameRef.current = true;
          }
        }
        runsFetchedAtRef.current = Date.now();
        setMyRunsLoadFailed(false);
      } catch {
        if (runsSeqRef.current !== reqSeq) return;
        setMyRunsLoadFailed(true);
      } finally {
        if (runsSeqRef.current === reqSeq) {
          setMyRunsLoading(false);
          runsInFlightRef.current = null;
        }
      }
    })();
    runsInFlightRef.current = req;
    return req;
  }, []);

  useEffect(() => {
    void loadMyProfileOnly();
  }, [loadMyProfileOnly]);

  const displayedBest = Math.max(bestScore, snapshot.score);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  const handleSnapshot = useCallback((next: GameSnapshot) => {
    setSnapshot(next);
    setBestScore((prev) => (next.score > prev ? next.score : prev));
  }, []);

  const persistRun = useCallback(
    async (snap: GameSnapshot) => {
      setSavingRun(true);
      setSaveError(null);
      const seqAtStart = renameSeqRef.current;
      try {
        const res = await saveGameResult({
          score: snap.score,
          highestLevel: snap.highestLevel,
          ultimateCount: snap.ultimateCount,
          bossCharacter: lineup[snap.highestLevel] || bossCharId,
          maxCombo: snap.maxCombo,
          merges: snap.merges,
          language: locale,
          // Never send a placeholder name while cloud profile is still loading
          displayName: hasExplicitNameRef.current ? displayName : undefined
        });
        setSavedRun(res.saved);
        setSyncedCloud(res.syncedCloud);
        setIsNewBest(res.isNewBest);
        if (renameSeqRef.current === seqAtStart && res.displayName) {
          setDisplayName(res.displayName);
        }
        setMyRuns((prev) => [res.run, ...prev.filter((r) => r.id !== res.run.id)].slice(0, 50));
        if (res.syncedCloud) {
          // Invalidate client caches and fetch updated rank (hits write-through server cache)
          globalFetchedAtRef.current = 0;
          runsFetchedAtRef.current = 0;
          await loadGlobalLeaderboard({ force: true, bypassServerCache: false });
        }
      } catch {
        setSaveError(t.errors.saveFailed);
      } finally {
        setSavingRun(false);
      }
    },
    [bossCharId, displayName, lineup, loadGlobalLeaderboard, locale, t.errors.saveFailed]
  );

  const handleGameOver = useCallback(
    (finalSnap: GameSnapshot) => {
      setGameOverSnap(finalSnap);
      setSavedRun(false);
      setSyncedCloud(false);
      setSaveError(null);
      setIsNewBest(finalSnap.score > 0 && finalSnap.score >= displayedBest);

      if (finalSnap.score > 0 || finalSnap.merges > 0) {
        void persistRun(finalSnap);
      }
    },
    [displayedBest, persistRun]
  );

  const handleRename = useCallback(
    async (nextName: string): Promise<boolean> => {
      renameSeqRef.current += 1;
      const res = await updatePlayerNickname(nextName, locale, bossCharId);
      if (!res.ok) return false;
      hasExplicitNameRef.current = true;
      setDisplayName(res.displayName);
      setGlobalEntries((prev) =>
        prev.map((e) => (e.isMe ? { ...e, displayName: res.displayName } : e))
      );
      // Invalidate client leaderboard cache without firing an immediate redundant refetch
      globalFetchedAtRef.current = 0;
      return true;
    },
    [bossCharId, locale]
  );

  const handleOpenLeaderboard = useCallback(() => {
    setBoardOpen(true);
    void loadGlobalLeaderboard({ force: false });
  }, [loadGlobalLeaderboard]);

  const handleSelectBoardTab = useCallback(
    (tab: 'global' | 'history') => {
      if (tab === 'history') {
        void loadMyHistory({ force: false });
      } else {
        void loadGlobalLeaderboard({ force: false });
      }
    },
    [loadGlobalLeaderboard, loadMyHistory]
  );

  const handleRefreshBoard = useCallback(
    async (tab: 'global' | 'history') => {
      if (tab === 'history') {
        await loadMyHistory({ force: true });
      } else {
        await loadGlobalLeaderboard({ force: true, bypassServerCache: true });
      }
    },
    [loadGlobalLeaderboard, loadMyHistory]
  );

  const handleRestart = useCallback(() => {
    soundEngine.unlock();
    setGameOverSnap(null);
    setSavedRun(false);
    setSyncedCloud(false);
    setSaveError(null);
    setIsNewBest(false);
    setToast(null);
    canvasRef.current?.restart();
  }, []);

  const handleApplyLineup = useCallback(
    (nextLineup: AiGirlId[]) => {
      setLineup(nextLineup);
      saveLineupPreference(nextLineup);
      showToast(t.lineup.appliedToast);
    },
    [showToast, t.lineup.appliedToast]
  );

  const handleSwap = useCallback(() => {
    soundEngine.unlock();
    canvasRef.current?.swapNext();
  }, []);

  const handleSwirl = useCallback(() => {
    soundEngine.unlock();
    canvasRef.current?.triggerSwirl();
  }, []);

  const toggleMute = useCallback(() => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  }, [muted]);

  const handleToggleSoundMenu = useCallback(() => {
    soundEngine.unlock();
    setLangMenuOpen(false);
    setSoundMenuOpen((v) => !v);
  }, []);

  const handleSelectSoundPack = useCallback((nextPack: SoundPackId) => {
    soundEngine.setPack(nextPack, true);
    setSoundPack(nextPack);
    setMuted(false);
  }, []);

  const currentLocaleMeta = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
  const anyModalOpen =
    lineupOpen || boardOpen || guideOpen || gameOverSnap !== null || soundMenuOpen || langMenuOpen;
  const swirlReady = snapshot.tideEnergy >= 100 && !snapshot.isGameOver;
  const nextCharId = lineup[snapshot.nextLevelIndex] || lineup[1];

  return (
    <div className="app-shell">
      {/* Zero-Overlap Mobile Header */}
      <header className="top-bar">
        <div className="brand-group">
          <a href="/" className="home-link-btn" aria-label={t.backHome} title={t.backHome}>
            <ArrowLeft size={15} />
          </a>
          <AiGirlToken
            characterId={bossCharId}
            variant="lv12"
            size={26}
            title={AI_GIRL_MAP[bossCharId].names[locale]}
            highlightGold
          />
          <div className="brand-text">
            <h1>{t.appTitle}</h1>
          </div>
        </div>

        <div className="top-actions">
          <div className="lang-picker" ref={langMenuRef}>
            <button
              type="button"
              className="pill-btn lang-btn"
              onClick={() => {
                setSoundMenuOpen(false);
                setLangMenuOpen((v) => !v);
              }}
              aria-expanded={langMenuOpen}
              aria-label="Language"
            >
              <Globe size={13} />
              <span>{currentLocaleMeta.shortLabel}</span>
            </button>
            {langMenuOpen && (
              <div className="lang-menu" role="menu">
                {LOCALES.map((loc) => (
                  <button
                    key={loc.code}
                    type="button"
                    role="menuitem"
                    className={`lang-option ${loc.code === locale ? 'active' : ''}`}
                    onClick={() => {
                      setLocale(loc.code);
                      setLangMenuOpen(false);
                    }}
                  >
                    <span>{loc.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-circle-btn lineup-trigger-btn"
            onClick={() => {
              setLangMenuOpen(false);
              setSoundMenuOpen(false);
              setLineupOpen(true);
            }}
            aria-label={t.lineupBtn}
            title={t.lineupBtn}
          >
            <SlidersHorizontal size={15} />
          </button>

          <button
            type="button"
            className="icon-circle-btn trophy-btn"
            onClick={() => {
              setLangMenuOpen(false);
              setSoundMenuOpen(false);
              handleOpenLeaderboard();
            }}
            aria-label={t.leaderboard}
            title={t.leaderboard}
          >
            <Trophy size={15} />
          </button>

          <div className="sound-picker" ref={soundMenuRef}>
            <button
              type="button"
              className={`icon-circle-btn ${!muted ? 'sound-active' : ''} ${soundMenuOpen ? 'menu-open' : ''}`}
              onClick={handleToggleSoundMenu}
              aria-expanded={soundMenuOpen}
              aria-haspopup="menu"
              aria-label={soundCopy.title}
              title={`${soundCopy.title} · ${muted ? t.soundOff : soundCopy.packs[soundPack].name}`}
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>

            {soundMenuOpen && (
              <div className="sound-menu" role="menu" aria-label={soundCopy.title}>
                <div className="sound-menu-head">
                  <div className="sound-menu-title-wrap">
                    <span className="sound-menu-title">{soundCopy.title}</span>
                    <span className="sound-menu-hint">{soundCopy.tapPreview}</span>
                  </div>
                  <button
                    type="button"
                    className={`sound-mute-pill ${muted ? 'is-muted' : ''}`}
                    onClick={toggleMute}
                    aria-pressed={muted}
                  >
                    {muted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                    <span>{muted ? t.soundOff : t.soundOn}</span>
                  </button>
                </div>

                <div className="sound-option-list">
                  {SOUND_PACK_IDS.map((packId) => {
                    const meta = soundCopy.packs[packId];
                    const isSelected = soundPack === packId;
                    return (
                      <button
                        key={packId}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected && !muted}
                        data-sound-pack={packId}
                        className={`sound-option ${isSelected ? 'active' : ''} ${muted ? 'is-muted' : ''}`}
                        onClick={() => handleSelectSoundPack(packId)}
                      >
                        <span className="sound-opt-main">
                          <span className={`sound-dot pack-${packId}`} aria-hidden="true" />
                          <span className="sound-opt-text">
                            <span className="sound-opt-name">{meta.name}</span>
                            <span className="sound-opt-desc">{meta.desc}</span>
                          </span>
                        </span>
                        {isSelected && (
                          <span className="sound-opt-check" aria-hidden="true">
                            <Check size={14} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-circle-btn"
            onClick={() => {
              setLangMenuOpen(false);
              setSoundMenuOpen(false);
              handleRestart();
            }}
            aria-label={t.restart}
            title={t.restart}
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </header>

      {/* Score & Next AI-Girl HUD */}
      <section className="hud-row" aria-label="Game stats">
        <div className="hud-card score-card">
          <span className="hud-label">{t.score}</span>
          <span className="hud-value">{snapshot.score.toLocaleString()}</span>
        </div>

        <div className="hud-card best-card">
          <span className="hud-label">{t.best}</span>
          <span className="hud-value">{displayedBest.toLocaleString()}</span>
        </div>

        <button
          type="button"
          className="hud-card next-card"
          onClick={handleSwap}
          disabled={!snapshot.canSwap || snapshot.isGameOver}
          title={t.swap}
        >
          <span className="hud-label">{t.next}</span>
          <AiGirlToken
            characterId={nextCharId}
            levelIndex={snapshot.nextLevelIndex}
            size={34}
            title={AI_GIRL_MAP[nextCharId].names[locale]}
          />
        </button>
      </section>

      {/* Top 12-Level Evolution Ladder (non-clickable display strip + dedicated '?' guide trigger) */}
      <section className="evo-top-bar" aria-label={t.evolution.title}>
        <div className="evo-strip evo-strip-12" aria-hidden="true">
          {LEVEL_SPECS.map((spec) => {
            const charId = lineup[spec.index];
            return (
              <div
                key={spec.level}
                className={`evo-dot ${spec.index <= snapshot.highestLevel ? 'reached' : ''}`}
              >
                <AiGirlToken
                  characterId={charId}
                  levelIndex={spec.index}
                  size={20}
                  title={`Lv.${spec.level} ${AI_GIRL_MAP[charId].names[locale]}`}
                />
              </div>
            );
          })}
        </div>
        <button
          type="button"
          className="evo-guide-btn"
          onClick={() => setGuideOpen(true)}
          aria-label={t.guide}
          title={t.evolution.title}
        >
          <HelpCircle size={15} />
        </button>
      </section>

      {/* Main 12-Level Playfield */}
      <main className="stage-wrap">
        <div className="canvas-frame">
          {toast && <div className="celebration-toast">{toast}</div>}
          {snapshot.dangerRatio > 0.15 && !snapshot.isGameOver && (
            <div className="danger-pill">{t.dangerWarning}</div>
          )}

          <PopPopCanvas
            ref={canvasRef}
            t={t}
            lineup={lineup}
            paused={anyModalOpen}
            onSnapshot={handleSnapshot}
            onGameOver={handleGameOver}
            onToast={showToast}
          />
        </div>
      </main>

      {/* Bottom Tactical Powers Only (Zero accidental popup taps) */}
      <footer className="bottom-area">
        <div className="power-row">
          <button
            type="button"
            className={`power-btn swap-btn ${snapshot.canSwap && !snapshot.isGameOver ? 'ready' : 'used'}`}
            disabled={!snapshot.canSwap || snapshot.isGameOver}
            onClick={handleSwap}
          >
            <ArrowLeftRight size={15} />
            <span>{t.swap}</span>
          </button>

          <button
            type="button"
            className={`power-btn swirl-btn ${swirlReady ? 'ready' : 'charging'}`}
            disabled={!swirlReady}
            onClick={handleSwirl}
          >
            <span
              className="swirl-fill"
              style={{ width: `${Math.min(100, snapshot.tideEnergy)}%` }}
              aria-hidden="true"
            />
            <span className="swirl-content">
              <Waves size={15} />
              <span>
                {swirlReady
                  ? `${t.swirl} · ${t.tideReady}`
                  : `${t.tideCharging} ${Math.floor(snapshot.tideEnergy)}%`}
              </span>
            </span>
          </button>
        </div>
      </footer>

      <LineupModal
        open={lineupOpen}
        t={t}
        locale={locale}
        lineup={lineup}
        onApply={handleApplyLineup}
        onClose={() => setLineupOpen(false)}
      />

      <LeaderboardSheet
        open={boardOpen}
        t={t}
        boardStatus={boardStatusCopy}
        locale={locale}
        displayName={displayName}
        myRank={myGlobalRank}
        globalEntries={globalEntries}
        globalLoading={globalLoading}
        globalError={globalLoadFailed}
        myRuns={myRuns}
        myRunsLoading={myRunsLoading}
        myRunsError={myRunsLoadFailed}
        onSelectTab={handleSelectBoardTab}
        onRename={handleRename}
        onRefresh={handleRefreshBoard}
        onClose={() => setBoardOpen(false)}
      />

      <GameOverModal
        open={gameOverSnap !== null}
        t={t}
        locale={locale}
        lineup={lineup}
        snapshot={gameOverSnap}
        displayName={displayName}
        saving={savingRun}
        saved={savedRun}
        syncedCloud={syncedCloud}
        isNewBest={isNewBest}
        globalRank={myGlobalRank}
        saveError={saveError}
        onRename={handleRename}
        onPlayAgain={handleRestart}
        onOpenLeaderboard={handleOpenLeaderboard}
      />

      <EvolutionModal
        open={guideOpen}
        t={t}
        locale={locale}
        lineup={lineup}
        onOpenLineup={() => setLineupOpen(true)}
        onClose={() => setGuideOpen(false)}
      />
    </div>
  );
}
