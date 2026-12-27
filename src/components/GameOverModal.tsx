import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  ExternalLink,
  LogIn,
  RotateCcw,
  Sparkles,
  Trophy
} from 'lucide-react';
import type { GameSnapshot } from '../game/OceanCanvas';
import type { TranslationPack } from '../i18n/translations';
import { getStandaloneBrowserUrl } from '../firebase/config';
import { CreatureIcon } from './CreatureIcon';

interface GameOverModalProps {
  open: boolean;
  t: TranslationPack;
  snapshot: GameSnapshot | null;
  user: User | null;
  saving: boolean;
  saved: boolean;
  isNewBest: boolean;
  globalRank: number | null;
  saveError: string | null;
  needsExternalBrowser: boolean;
  onSaveWithGoogle: () => Promise<void>;
  onPlayAgain: () => void;
  onOpenLeaderboard: () => void;
}

export function GameOverModal({
  open,
  t,
  snapshot,
  user,
  saving,
  saved,
  isNewBest,
  globalRank,
  saveError,
  needsExternalBrowser,
  onSaveWithGoogle,
  onPlayAgain,
  onOpenLeaderboard
}: GameOverModalProps) {
  if (!open || !snapshot) return null;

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
            <CreatureIcon tier={snapshot.highestCreature} size={34} />
            <div className="stat-val">{t.creatures[snapshot.highestCreature]}</div>
            <div className="stat-lbl">{t.gameOver.highestCreature}</div>
          </div>
          <div className="stat-tile">
            <div className="stat-emoji">👑</div>
            <div className="stat-val">{snapshot.kingCount}</div>
            <div className="stat-lbl">{t.gameOver.kings}</div>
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
                {t.gameOver.savedCloud}
                {globalRank ? ` · ${t.gameOver.yourRank} #${globalRank}` : ''}
              </span>
            </div>
          ) : !user ? (
            <>
              <p className="save-hint">{t.gameOver.signInBenefit}</p>
              <button
                type="button"
                className="primary-btn full"
                onClick={() => void onSaveWithGoogle()}
              >
                <LogIn size={17} />
                <span>{t.gameOver.signInToSave}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="primary-btn full"
              onClick={() => void onSaveWithGoogle()}
            >
              <Trophy size={17} />
              <span>{t.gameOver.savedCloud}</span>
            </button>
          )}

          {saveError && <p className="inline-error">{saveError}</p>}

          {needsExternalBrowser && (
            <div className="popup-fallback-box">
              <p>{t.gameOver.popupBlockedHint}</p>
              <a
                className="browser-fallback-link"
                href={getStandaloneBrowserUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={14} />
                <span>{t.gameOver.openInBrowser}</span>
              </a>
            </div>
          )}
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
