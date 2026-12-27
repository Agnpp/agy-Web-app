import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  ExternalLink,
  LogIn,
  RotateCcw,
  Sparkles,
  Trophy
} from 'lucide-react';
import type { GameSnapshot } from '../game/PopPopCanvas';
import type { LocaleCode, TranslationPack } from '../i18n/translations';
import { AI_GIRL_MAP, type AiGirlId } from '../game/aiGirls';
import { getStandaloneBrowserUrl } from '../firebase/config';
import { AiGirlToken } from './AiGirlToken';

interface GameOverModalProps {
  open: boolean;
  t: TranslationPack;
  locale: LocaleCode;
  lineup: readonly AiGirlId[];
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
  locale,
  lineup,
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

  const topCharId = lineup[snapshot.highestLevel] || lineup[0];
  const topGirl = AI_GIRL_MAP[topCharId];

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
