import { useEffect, useState } from 'react';
import { CheckCircle2, Edit3, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import type { GameSnapshot } from '../game/PopPopCanvas';
import type { LocaleCode, TranslationPack } from '../i18n/translations';
import { AI_GIRL_MAP, type AiGirlId } from '../game/aiGirls';
import { AiGirlToken } from './AiGirlToken';

interface GameOverModalProps {
  open: boolean;
  t: TranslationPack;
  locale: LocaleCode;
  lineup: readonly AiGirlId[];
  snapshot: GameSnapshot | null;
  displayName: string;
  saving: boolean;
  saved: boolean;
  syncedCloud: boolean;
  isNewBest: boolean;
  globalRank: number | null;
  saveError: string | null;
  onRename: (nextName: string) => Promise<boolean>;
  onPlayAgain: () => void;
  onOpenLeaderboard: () => void;
}

export function GameOverModal({
  open,
  t,
  locale,
  lineup,
  snapshot,
  displayName,
  saving,
  saved,
  syncedCloud,
  isNewBest,
  globalRank,
  saveError,
  onRename,
  onPlayAgain,
  onOpenLeaderboard
}: GameOverModalProps) {
  const [draftName, setDraftName] = useState(displayName);
  const [draftDirty, setDraftDirty] = useState(false);
  const [nameSaving, setNameSaving] = useState(false);
  const [nameSaved, setNameSaved] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setDraftDirty(false);
      setDraftName(displayName);
    }
  }, [open]);

  useEffect(() => {
    if (open && !draftDirty) {
      setDraftName(displayName);
    }
  }, [displayName, draftDirty, open]);

  if (!open || !snapshot) return null;

  const topCharId = lineup[snapshot.highestLevel] || lineup[0];
  const topGirl = AI_GIRL_MAP[topCharId];

  const handleRenameSubmit = async (e: React.FormEvent) => {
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
        setDraftDirty(false);
        setNameSaved(true);
        window.setTimeout(() => setNameSaved(false), 2000);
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
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.gameOver.title}>
      <div className="gameover-card">
        {isNewBest && (
          <div className="new-best-ribbon">
            <Sparkles size={15} />
            <span>{t.gameOver.newBest}</span>
          </div>
        )}

        <h2 className="gameover-title">{t.gameOver.title}</h2>

        <div className="gameover-hero">
          <div className="gameover-score-label">{t.gameOver.finalScore}</div>
          <div className="gameover-score-val">{snapshot.score.toLocaleString()}</div>
        </div>

        <div className="gameover-stats-grid">
          <div className="stat-tile">
            <AiGirlToken
              characterId={topCharId}
              levelIndex={snapshot.highestLevel}
              size={36}
              title={topGirl.names[locale]}
            />
            <div className="stat-val">Lv.{snapshot.highestLevel + 1}</div>
            <div className="stat-lbl">{topGirl.names[locale]}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-emoji">👑</div>
            <div className="stat-val">{snapshot.ultimateCount}</div>
            <div className="stat-lbl">{t.gameOver.ultimates}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-emoji">⚡</div>
            <div className="stat-val">×{snapshot.maxCombo}</div>
            <div className="stat-lbl">{t.gameOver.maxCombo}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-emoji">✨</div>
            <div className="stat-val">{snapshot.merges}</div>
            <div className="stat-lbl">{t.gameOver.merges}</div>
          </div>
        </div>

        <div className="cloud-save-box">
          {saving ? (
            <div className="save-status saving">{t.gameOver.savingCloud}</div>
          ) : saved ? (
            <div className="save-status done">
              <CheckCircle2 size={17} />
              <span>
                {syncedCloud ? t.gameOver.savedCloud : t.gameOver.savedLocal}
                {syncedCloud && globalRank ? ` · ${t.gameOver.yourRank} #${globalRank}` : ''}
              </span>
            </div>
          ) : null}

          <form className="gameover-name-form" onSubmit={handleRenameSubmit}>
            <label className="gameover-name-label" htmlFor="gameover-nickname-input">
              <Edit3 size={12} />
              <span>{t.gameOver.nicknamePrompt}</span>
              {nameSaved && <span className="saved-chip">{t.board.saved}</span>}
            </label>
            <div className="gameover-name-row">
              <input
                id="gameover-nickname-input"
                type="text"
                value={draftName}
                onChange={(e) => {
                  setDraftDirty(true);
                  setDraftName(e.target.value);
                }}
                maxLength={24}
                placeholder={t.board.nicknamePlaceholder}
              />
              <button
                type="submit"
                className="mini-pill-btn primary"
                disabled={nameSaving || draftName.trim().length === 0}
              >
                {t.board.save}
              </button>
            </div>
          </form>

          {(nameError || saveError) && <p className="inline-error">{nameError || saveError}</p>}
        </div>

        <div className="gameover-actions">
          <button type="button" className="secondary-btn" onClick={onOpenLeaderboard}>
            <Trophy size={17} />
            <span>{t.gameOver.viewLeaderboard}</span>
          </button>
          <button type="button" className="play-again-btn" onClick={onPlayAgain}>
            <RotateCcw size={17} />
            <span>{t.gameOver.playAgain}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
