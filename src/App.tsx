import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowLeftRight,
  Globe,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
  Volume2,
  VolumeX,
  Waves
} from 'lucide-react';
import {
  LOCALES,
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
import { soundEngine } from './game/audio';
import { AiGirlToken } from './components/AiGirlToken';
import { LineupModal } from './components/LineupModal';
import { LeaderboardSheet } from './components/LeaderboardSheet';
import { GameOverModal } from './components/GameOverModal';
import { EvolutionModal } from './components/EvolutionModal';
import {
  auth,
  isEmbeddedFrame,
  signInWithGoogle,
  signOutPlayer
} from './firebase/config';
import {
  saveGameResult,
  subscribeGlobalLeaderboard,
  subscribeMyRuns,
  type GameRunRecord,
  type LeaderboardEntry
} from './firebase/leaderboard';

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

export function App() {
  const [locale, setLocale] = useState<LocaleCode>(() => detectInitialLocale());
  const [lineup, setLineup] = useState<AiGirlId[]>(() => loadSavedLineup());
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [snapshot, setSnapshot] = useState<GameSnapshot>(INITIAL_SNAPSHOT);
  const [sessionBest, setSessionBest] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const [lineupOpen, setLineupOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [gameOverSnap, setGameOverSnap] = useState<GameSnapshot | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [globalEntries, setGlobalEntries] = useState<LeaderboardEntry[]>([]);
  const [globalLoading, setGlobalLoading] = useState(true);
  const [myRuns, setMyRuns] = useState<GameRunRecord[]>([]);
  const [myRunsLoading, setMyRunsLoading] = useState(false);
  const [needsExternalBrowser, setNeedsExternalBrowser] = useState(() => isEmbeddedFrame());
  const [authError, setAuthError] = useState<string | null>(null);

  const [savingRun, setSavingRun] = useState(false);
  const [savedRun, setSavedRun] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const canvasRef = useRef<PopPopCanvasHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const t = TRANSLATIONS[locale];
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
    if (!langMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [langMenuOpen]);

  useEffect(() => {
    setGlobalLoading(true);
    const unsub = subscribeGlobalLeaderboard(
      (entries) => {
        setGlobalEntries(entries);
        setGlobalLoading(false);
      },
      () => {
        setGlobalLoading(false);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    let unsubRuns: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      unsubRuns?.();
      unsubRuns = null;

      if (!currentUser) {
        setMyRuns([]);
        setMyRunsLoading(false);
        return;
      }

      setMyRunsLoading(true);
      unsubRuns = subscribeMyRuns(
        currentUser.uid,
        (runs) => {
          setMyRuns(runs);
          setMyRunsLoading(false);
        },
        () => {
          setMyRunsLoading(false);
        }
      );
    });

    return () => {
      unsubRuns?.();
      unsubAuth();
    };
  }, []);

  const cloudBestScore = useMemo(() => {
    if (!user) return 0;
    const entry = globalEntries.find((e) => e.ownerId === user.uid);
    return entry?.bestScore ?? 0;
  }, [globalEntries, user]);

  const myGlobalRank = useMemo(() => {
    if (!user) return null;
    const idx = globalEntries.findIndex((e) => e.ownerId === user.uid);
    return idx >= 0 ? idx + 1 : null;
  }, [globalEntries, user]);

  const displayedBest = Math.max(sessionBest, cloudBestScore, snapshot.score);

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
    setSessionBest((prev) => (next.score > prev ? next.score : prev));
  }, []);

  const persistRun = useCallback(
    async (snap: GameSnapshot) => {
      setSavingRun(true);
      setSaveError(null);
      try {
        const res = await saveGameResult({
          score: snap.score,
          highestLevel: snap.highestLevel,
          ultimateCount: snap.ultimateCount,
          bossCharacter: lineup[snap.highestLevel] || bossCharId,
          maxCombo: snap.maxCombo,
          merges: snap.merges,
          language: locale
        });
        if (res.saved) {
          setSavedRun(true);
          setIsNewBest(res.isNewBest);
          setNeedsExternalBrowser(false);
        } else if (res.authPrompt) {
          if (res.authPrompt.needsExternalBrowser) {
            setNeedsExternalBrowser(true);
          }
          setSaveError(t.errors.authFailed);
        }
      } catch {
        setSaveError(t.errors.saveFailed);
      } finally {
        setSavingRun(false);
      }
    },
    [bossCharId, lineup, locale, t.errors.authFailed, t.errors.saveFailed]
  );

  const handleGameOver = useCallback(
    (finalSnap: GameSnapshot) => {
      setGameOverSnap(finalSnap);
      setSavedRun(false);
      setSaveError(null);
      setIsNewBest(finalSnap.score > 0 && finalSnap.score >= displayedBest);

      if (auth.currentUser && finalSnap.score > 0) {
        void persistRun(finalSnap);
      }
    },
    [displayedBest, persistRun]
  );

  const handleManualSignIn = useCallback(async () => {
    setAuthError(null);
    const res = await signInWithGoogle();
    if (!res.user) {
      if (res.needsExternalBrowser) {
        setNeedsExternalBrowser(true);
      }
      setAuthError(t.errors.authFailed);
    } else {
      setNeedsExternalBrowser(false);
    }
  }, [t.errors.authFailed]);

  const handleSignOut = useCallback(async () => {
    await signOutPlayer();
  }, []);

  const handleRestart = useCallback(() => {
    soundEngine.unlock();
    setGameOverSnap(null);
    setSavedRun(false);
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

  const currentLocaleMeta = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
  const anyModalOpen = lineupOpen || boardOpen || guideOpen || gameOverSnap !== null;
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
              onClick={() => setLangMenuOpen((v) => !v)}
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
                    <span className="lang-flag">{loc.flag}</span>
                    <span>{loc.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-circle-btn lineup-trigger-btn"
            onClick={() => setLineupOpen(true)}
            aria-label={t.lineupBtn}
            title={t.lineupBtn}
          >
            <SlidersHorizontal size={15} />
          </button>

          <button
            type="button"
            className="icon-circle-btn trophy-btn"
            onClick={() => setBoardOpen(true)}
            aria-label={t.leaderboard}
            title={t.leaderboard}
          >
            <Trophy size={15} />
          </button>

          <button
            type="button"
            className={`icon-circle-btn ${!muted ? 'sound-active' : ''}`}
            onClick={toggleMute}
            aria-label={muted ? t.soundOff : t.soundOn}
            title={muted ? t.soundOff : t.soundOn}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          <button
            type="button"
            className="icon-circle-btn"
            onClick={handleRestart}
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

      {/* Bottom 12-Level AI-Girl Ladder + Tactical Powers */}
      <footer className="bottom-area">
        <button
          type="button"
          className="evo-strip evo-strip-12"
          onClick={() => setGuideOpen(true)}
          aria-label={t.evolution.title}
        >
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
                  size={21}
                  title={`Lv.${spec.level} ${AI_GIRL_MAP[charId].names[locale]}`}
                />
              </div>
            );
          })}
        </button>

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
        locale={locale}
        user={user}
        bossCharacter={bossCharId}
        globalEntries={globalEntries}
        globalLoading={globalLoading}
        myRuns={myRuns}
        myRunsLoading={myRunsLoading}
        needsExternalBrowser={needsExternalBrowser}
        authError={authError}
        onSignIn={handleManualSignIn}
        onSignOut={handleSignOut}
        onClose={() => setBoardOpen(false)}
      />

      <GameOverModal
        open={gameOverSnap !== null}
        t={t}
        locale={locale}
        lineup={lineup}
        snapshot={gameOverSnap}
        user={user}
        saving={savingRun}
        saved={savedRun}
        isNewBest={isNewBest}
        globalRank={myGlobalRank}
        saveError={saveError}
        needsExternalBrowser={needsExternalBrowser}
        onSaveWithGoogle={async () => {
          if (gameOverSnap) {
            await persistRun(gameOverSnap);
          }
        }}
        onPlayAgain={handleRestart}
        onOpenLeaderboard={() => {
          setBoardOpen(true);
        }}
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
