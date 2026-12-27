import { useState } from 'react';
import type { User } from 'firebase/auth';
import { Crown, Edit3, ExternalLink, History, LogIn, LogOut, Trophy, X } from 'lucide-react';
import {
  LOCALES,
  type LocaleCode,
  type TranslationPack
} from '../i18n/translations';
import {
  updatePlayerNickname,
  type GameRunRecord,
  type LeaderboardEntry
} from '../firebase/leaderboard';
import { getStandaloneBrowserUrl } from '../firebase/config';
import { AI_GIRL_MAP, type AiGirlId } from '../game/aiGirls';
import { AiGirlToken } from './AiGirlToken';

interface LeaderboardSheetProps {
  open: boolean;
  t: TranslationPack;
  locale: LocaleCode;
  user: User | null;
  bossCharacter: AiGirlId;
  globalEntries: LeaderboardEntry[];
  globalLoading: boolean;
  myRuns: GameRunRecord[];
  myRunsLoading: boolean;
  needsExternalBrowser: boolean;
  authError: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onClose: () => void;
}

function getFlagForLocale(code: LocaleCode): string {
  return LOCALES.find((l) => l.code === code)?.flag ?? '🌐';
}

export function LeaderboardSheet({
  open,
  t,
  locale,
  user,
  bossCharacter,
  globalEntries,
  globalLoading,
  myRuns,
  myRunsLoading,
  needsExternalBrowser,
  authError,
  onSignIn,
  onSignOut,
  onClose
}: LeaderboardSheetProps) {
  const [tab, setTab] = useState<'global' | 'history'>('global');
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [nameSaving, setNameSaving] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [nameSavedBadge, setNameSavedBadge] = useState(false);

  if (!open) return null;

  const myBoardEntry = user ? globalEntries.find((e) => e.ownerId === user.uid) : null;
  const myRankIndex = user ? globalEntries.findIndex((e) => e.ownerId === user.uid) : -1;

  const startEditingName = () => {
    setDraftName(myBoardEntry?.displayName || user?.displayName || '');
    setNameError(null);
    setNameSavedBadge(false);
    setEditingName(true);
  };

  const handleSaveNickname = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftName.trim();
    if (trimmed.length < 1 || trimmed.length > 24) {
      setNameError(t.errors.nicknameInvalid);
      return;
    }
    setNameSaving(true);
    setNameError(null);
    try {
      const ok = await updatePlayerNickname(trimmed, locale, bossCharacter);
      if (ok) {
        setEditingName(false);
        setNameSavedBadge(true);
        window.setTimeout(() => setNameSavedBadge(false), 2200);
      } else {
        setNameError(t.errors.nicknameInvalid);
      }
    } catch {
      setNameError(t.errors.saveFailed);
    } finally {
      setNameSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.board.title}>
      <div className="sheet-card">
        <div className="sheet-header">
          <div className="sheet-title-wrap">
            <Trophy size={20} className="icon-gold" />
            <h2>{t.board.title}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.board.close}>
            <X size={20} />
          </button>
        </div>

        <div className="player-strip">
          {user ? (
            <div className="player-strip-logged">
              <div className="player-identity">
                <span className="player-dot" />
                <span className="player-name-label">
                  {myBoardEntry?.displayName || user.displayName || 'Player'}
                </span>
                {myRankIndex >= 0 && <span className="rank-chip">#{myRankIndex + 1}</span>}
                {nameSavedBadge && <span className="saved-chip">{t.board.saved}</span>}
              </div>
              <div className="player-actions">
                <button type="button" className="mini-pill-btn" onClick={startEditingName}>
                  <Edit3 size={13} />
                  <span>{t.board.editNickname}</span>
                </button>
                <button
                  type="button"
                  className="mini-pill-btn ghost"
                  onClick={() => void onSignOut()}
                >
                  <LogOut size={13} />
                  <span>{t.signOut}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="player-strip-guest">
              <button type="button" className="primary-btn compact" onClick={() => void onSignIn()}>
                <LogIn size={16} />
                <span>{t.signIn}</span>
              </button>
              {needsExternalBrowser && (
                <a
                  className="browser-fallback-link"
                  href={getStandaloneBrowserUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={14} />
                  <span>{t.gameOver.openInBrowser}</span>
                </a>
              )}
            </div>
          )}

          {authError && <p className="inline-error">{authError}</p>}

          {editingName && user && (
            <form className="nickname-form" onSubmit={handleSaveNickname}>
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                maxLength={24}
                placeholder={t.board.nicknamePlaceholder}
                autoFocus
              />
              <button type="submit" className="mini-pill-btn primary" disabled={nameSaving}>
                {t.board.save}
              </button>
              <button
                type="button"
                className="mini-pill-btn ghost"
                onClick={() => setEditingName(false)}
              >
                {t.board.cancel}
              </button>
              {nameError && <p className="inline-error full-width">{nameError}</p>}
            </form>
          )}
        </div>

        <div className="sheet-tabs">
          <button
            type="button"
            className={`sheet-tab ${tab === 'global' ? 'active' : ''}`}
            onClick={() => setTab('global')}
          >
            <Trophy size={15} />
            <span>{t.board.globalTab}</span>
          </button>
          <button
            type="button"
            className={`sheet-tab ${tab === 'history' ? 'active' : ''}`}
            onClick={() => setTab('history')}
          >
            <History size={15} />
            <span>{t.board.myHistoryTab}</span>
          </button>
        </div>

        <div className="sheet-body">
          {tab === 'global' ? (
            globalLoading ? (
              <div className="empty-state">{t.board.loading}</div>
            ) : globalEntries.length === 0 ? (
              <div className="empty-state">{t.board.emptyGlobal}</div>
            ) : (
              <ul className="rank-list">
                {globalEntries.map((entry, idx) => {
                  const isMe = user?.uid === entry.ownerId;
                  const rankNum = idx + 1;
                  return (
                    <li
                      key={entry.id}
                      className={`rank-row ${isMe ? 'is-me' : ''} ${rankNum <= 3 ? `top-${rankNum}` : ''}`}
                    >
                      <div className="rank-num">
                        {rankNum === 1 ? (
                          <Crown size={18} className="medal-1" />
                        ) : rankNum === 2 ? (
                          <span className="medal-badge medal-2">2</span>
                        ) : rankNum === 3 ? (
                          <span className="medal-badge medal-3">3</span>
                        ) : (
                          <span>{rankNum}</span>
                        )}
                      </div>
                      <div className="rank-creature">
                        <AiGirlToken
                          characterId={entry.bossCharacter}
                          levelIndex={entry.highestLevel}
                          size={32}
                          title={AI_GIRL_MAP[entry.bossCharacter].names[locale]}
                        />
                      </div>
                      <div className="rank-info">
                        <div className="rank-name-row">
                          <span className="rank-flag">{getFlagForLocale(entry.language)}</span>
                          <span className="rank-name">{entry.displayName}</span>
                          {isMe && <span className="you-tag">{t.board.you}</span>}
                        </div>
                        <div className="rank-sub">
                          <span>Lv.{entry.highestLevel + 1}</span>
                          <span>·</span>
                          <span>👑 ×{entry.ultimateCount}</span>
                          <span>·</span>
                          <span>
                            {entry.gamesPlayed} {t.board.gamesUnit}
                          </span>
                        </div>
                      </div>
                      <div className="rank-score">{entry.bestScore.toLocaleString()}</div>
                    </li>
                  );
                })}
              </ul>
            )
          ) : !user ? (
            <div className="empty-state-cta">
              <p>{t.board.signInHistoryHint}</p>
              <button type="button" className="primary-btn" onClick={() => void onSignIn()}>
                <LogIn size={16} />
                <span>{t.signIn}</span>
              </button>
              {needsExternalBrowser && (
                <a
                  className="browser-fallback-link"
                  href={getStandaloneBrowserUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={14} />
                  <span>{t.gameOver.openInBrowser}</span>
                </a>
              )}
            </div>
          ) : myRunsLoading ? (
            <div className="empty-state">{t.board.loading}</div>
          ) : myRuns.length === 0 ? (
            <div className="empty-state">{t.board.emptyHistory}</div>
          ) : (
            <ul className="rank-list">
              {myRuns.map((run) => (
                <li key={run.id} className="rank-row history-row">
                  <div className="rank-creature">
                    <AiGirlToken
                      characterId={run.bossCharacter}
                      levelIndex={run.highestLevel}
                      size={34}
                      title={AI_GIRL_MAP[run.bossCharacter].names[locale]}
                    />
                  </div>
                  <div className="rank-info">
                    <div className="rank-name-row">
                      <span className="rank-name">
                        Lv.{run.highestLevel + 1} · {AI_GIRL_MAP[run.bossCharacter].names[locale]}
                      </span>
                      {run.ultimateCount > 0 && (
                        <span className="king-pill">👑 ×{run.ultimateCount}</span>
                      )}
                    </div>
                    <div className="rank-sub">
                      <span>
                        {t.board.comboLabel} ×{run.maxCombo}
                      </span>
                      <span>·</span>
                      <span>
                        {t.board.mergesLabel} {run.merges}
                      </span>
                      <span>·</span>
                      <span>
                        {new Date(run.createdAtMs).toLocaleDateString(locale, {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="rank-score">{run.score.toLocaleString()}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
