import { BookOpen, X } from 'lucide-react';
import { CREATURES } from '../game/creatures';
import type { TranslationPack } from '../i18n/translations';
import { CreatureIcon } from './CreatureIcon';

interface EvolutionModalProps {
  open: boolean;
  t: TranslationPack;
  onClose: () => void;
}

export function EvolutionModal({ open, t, onClose }: EvolutionModalProps) {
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
            {CREATURES.map((creature) => (
              <div key={creature.key} className="evolution-item">
                <span className="evo-step">{creature.tier + 1}</span>
                <CreatureIcon tier={creature.tier} size={38} title={t.creatures[creature.tier]} />
                <div className="evo-name">{t.creatures[creature.tier]}</div>
                <div className="evo-pts">
                  +{creature.score} {t.evolution.pointsSuffix}
                </div>
              </div>
            ))}
          </div>

          <ul className="tips-list">
            <li>{t.evolution.tip1}</li>
            <li>{t.evolution.tip2}</li>
            <li>{t.evolution.tip3}</li>
            <li>{t.evolution.tip4}</li>
          </ul>

          <button type="button" className="play-again-btn full" onClick={onClose}>
            {t.evolution.gotIt}
          </button>
        </div>
      </div>
    </div>
  );
}
