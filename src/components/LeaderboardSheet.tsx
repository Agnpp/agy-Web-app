import { useEffect, useState } from 'react';
import { AlertCircle, Crown, Edit3, History, RefreshCw, Trophy, X } from 'lucide-react';
import type { BoardStatusCopy, LocaleCode, TranslationPack } from '../i18n/translations';
import type { GameRunRecord, LeaderboardEntry } from '../api/scores';
import { AI_GIRL_MAP, type AiGirlId } from '../game/aiGirls';
import { AiGirlToken } from './AiGirlToken';

interface LeaderboardSheetProps {
  open: boolean;
  t: TranslationPack;
  boardStatus: BoardStatusCopy;
  locale: LocaleCode;
  displayName: string;
  myRank: number | null;
  globalEntries: LeaderboardEntry[];
  globalLoading: boolean;
  globalError: boolean;
  myRuns: GameRunRecord[];
  myRunsLoading: boolean;
  myRunsError: boolean;
  onSelectTab: (tab: 'global' | 'history') => void;
  onRename: (nextName: string) => Promise<boolean>;
  onRefresh: (tab: 'global' | 'history') => Promise<void>;
  onClose: () => void;
}

export function LeaderboardSheet({
  open,
  t,
  boardStatus,
  locale,
  displayName,
  myRank,
  globalEntries,
  globalLoading,
  globalError,
  myRuns,
  myRunsLoading,
  myRunsError,
  onSelectTab,
  onRename,
  onRefresh,
  onClose
}: LeaderboardSheetProps) {
  const [tab, setTab] = useState<'global' | 'history'>('global');
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [nameSaving, setNameSaving] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [nameSavedBadge, setNameSavedBadge] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (open) {
      setTab('global');
      setEditingName(false);
      setNameError(null);
    }
  }, [open]);

  if (!open) return null;

  const startEditingName = () => {
    setDraftName(displayName);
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
      const ok = await onRename(trimmed);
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

  const handleSwitchTab = (nextTab: 'global' | 'history') => {
    setTab(nextTab);
    onSelectTab(nextTab);
  };

  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await onRefresh(tab);
    } finally {
      setRefreshing(false);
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
          <div className="sheet-header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => void handleRefresh()}
              aria-label={t.board.refresh}
              title={t.board.refresh}
            >
              <RefreshCw size={16} className={refreshing ? 'spin-icon' : ''} />
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label={t.board.close}>
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="player-strip">
          <div className="player-strip-logged">
            <div className="player-identity">
              <span className="player-dot" />
              <span className="player-name-label">{displayName || 'PopPlayer'}</span>
              {myRank !== null && <span className="rank-chip">#{myRank}</span>}
              {nameSavedBadge && <span className="saved-chip">{t.board.saved}</span>}
            </div>
            <div className="player-actions">
              <button type="button" className="mini-pill-btn" onClick={startEditingName}>
                <Edit3 size={13} />
                <span>{t.board.editNickname}</span>
              </button>
            </div>
          </div>

          {editingName && (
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
            onClick={() => handleSwitchTab('global')}
          >
            <Trophy size={15} />
            <span>{t.board.globalTab}</span>
          </button>
          <button
            type="button"
            className={`sheet-tab ${tab === 'history' ? 'active' : ''}`}
            onClick={() => handleSwitchTab('history')}
          >
            <History size={15} />
            <span>{t.board.myHistoryTab}</span>
          </button>
        </div>

        <div className="sheet-body">
          {tab === 'global' ? (
            globalLoading && globalEntries.length === 0 ? (
              <div className="empty-state">{t.board.loading}</div>
            ) : globalError && globalEntries.length === 0 ? (
              <div className="empty-state error-state" role="alert">
                <AlertCircle size={22} />
                <span>{boardStatus.loadGlobalFailed}</span>
                <button
                  type="button"
                  className="mini-pill-btn primary"
                  onClick={() => void handleRefresh()}
                  disabled={refreshing}
                >
                  <RefreshCw size={13} className={refreshing ? 'spin-icon' : ''} />
                  <span>{boardStatus.retry}</span>
                </button>
              </div>
            ) : globalEntries.length === 0 ? (
              <div className="empty-state">{t.board.emptyGlobal}</div>
            ) : (
              <>
                {globalError && (
                  <div className="board-error-banner" role="alert">
                    <AlertCircle size={14} />
                    <span>{boardStatus.loadGlobalFailed}</span>
                    <button
                      type="button"
                      className="mini-pill-btn ghost"
                      onClick={() => void handleRefresh()}
                      disabled={refreshing}
                    >
                      {boardStatus.retry}
                    </button>
                  </div>
                )}
                <ul className="rank-list">
                  {globalEntries.map((entry, idx) => {
                    const rankNum = idx + 1;
                    const charId: AiGirlId = entry.bossCharacter;
                    return (
                      <li
                        key={entry.id}
                        className={`rank-row ${entry.isMe ? 'is-me' : ''} ${rankNum <= 3 ? `top-${rankNum}` : ''}`}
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
                            characterId={charId}
                            levelIndex={entry.highestLevel}
                            size={32}
                            title={AI_GIRL_MAP[charId].names[locale]}
                          />
                        </div>
                        <div className="rank-info">
                          <div className="rank-name-row">
                            <span className="rank-name">{entry.displayName}</span>
                            {entry.isMe && <span className="you-tag">{t.board.you}</span>}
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
              </>
            )
          ) : myRunsLoading && myRuns.length === 0 ? (
            <div className="empty-state">{t.board.loading}</div>
          ) : myRunsError && myRuns.length === 0 ? (
            <div className="empty-state error-state" role="alert">
              <AlertCircle size={22} />
              <span>{boardStatus.loadHistoryFailed}</span>
              <button
                type="button"
                className="mini-pill-btn primary"
                onClick={() => void handleRefresh()}
                disabled={refreshing}
              >
                <RefreshCw size={13} className={refreshing ? 'spin-icon' : ''} />
                <span>{boardStatus.retry}</span>
              </button>
            </div>
          ) : myRuns.length === 0 ? (
            <div className="empty-state">{t.board.emptyHistory}</div>
          ) : (
            <>
              {myRunsError && (
                <div className="board-error-banner" role="alert">
                  <AlertCircle size={14} />
                  <span>{boardStatus.localOnlyHint}</span>
                  <button
                    type="button"
                    className="mini-pill-btn ghost"
                    onClick={() => void handleRefresh()}
                    disabled={refreshing}
                  >
                    {boardStatus.retry}
                  </button>
                </div>
              )}
              <ul className="rank-list">
                {myRuns.map((run) => {
                  const charId: AiGirlId = run.bossCharacter;
                  return (
                    <li key={run.id} className="rank-row history-row">
                      <div className="rank-creature">
                        <AiGirlToken
                          characterId={charId}
                          levelIndex={run.highestLevel}
                          size={34}
                          title={AI_GIRL_MAP[charId].names[locale]}
                        />
                      </div>
                      <div className="rank-info">
                        <div className="rank-name-row">
                          <span className="rank-name">
                            Lv.{run.highestLevel + 1} · {AI_GIRL_MAP[charId].names[locale]}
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
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
