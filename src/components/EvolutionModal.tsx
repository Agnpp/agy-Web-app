import { BookOpen, SlidersHorizontal, X } from 'lucide-react';
import { AI_GIRL_MAP, LEVEL_SPECS, type AiGirlId } from '../game/aiGirls';
import type { LocaleCode, TranslationPack } from '../i18n/translations';
import { AiGirlToken } from './AiGirlToken';

interface EvolutionModalProps {
  open: boolean;
  t: TranslationPack;
  locale: LocaleCode;
  lineup: readonly AiGirlId[];
  onOpenLineup: () => void;
  onClose: () => void;
}

export function EvolutionModal({
  open,
  t,
  locale,
  lineup,
  onOpenLineup,
  onClose
}: EvolutionModalProps) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.evolution.title}>
      <div className="sheet-card">
        <div className="sheet-header">
          <div className="sheet-title-wrap">
            <BookOpen size={20} className="icon-accent" />
            <h2>{t.evolution.title}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.board.close}>
            <X size={20} />
          </button>
        </div>

        <div className="sheet-body evolution-body">
          <p className="evolution-subtitle">{t.evolution.subtitle}</p>

          <div className="evolution-grid">
            {LEVEL_SPECS.map((spec) => {
              const charId = lineup[spec.index];
              const girl = AI_GIRL_MAP[charId];
              return (
                <div
                  key={spec.level}
                  className={`evolution-item ${spec.index === 0 ? 'evo-lv1' : ''} ${spec.index === 11 ? 'evo-lv12' : ''}`}
                >
                  <span className="evo-step">Lv.{spec.level}</span>
                  <AiGirlToken
                    characterId={charId}
                    levelIndex={spec.index}
                    size={42}
                    title={girl.names[locale]}
                  />
                  <div className="evo-name">{girl.names[locale]}</div>
                  <div className="evo-pts">
                    +{spec.score} {t.evolution.pointsSuffix}
                  </div>
                </div>
              );
            })}
          </div>

          <ul className="tips-list">
            <li>{t.evolution.tip1}</li>
            <li>{t.evolution.tip2}</li>
            <li>{t.evolution.tip3}</li>
            <li>{t.evolution.tip4}</li>
          </ul>

          <div className="evolution-actions">
            <button
              type="button"
              className="secondary-btn evo-customize-btn"
              onClick={() => {
                onClose();
                onOpenLineup();
              }}
            >
              <SlidersHorizontal size={15} />
              <span>{t.evolution.customizeBtn}</span>
            </button>
            <button type="button" className="play-again-btn evo-continue-btn" onClick={onClose}>
              {t.evolution.gotIt}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
