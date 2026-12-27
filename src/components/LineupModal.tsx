import { useEffect, useState } from 'react';
import { ArrowDownUp, Check, RotateCcw, Shuffle, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import {
  AI_GIRL_MAP,
  DEFAULT_LINEUP,
  LEVEL_SPECS,
  type AiGirlId
} from '../game/aiGirls';
import type { LocaleCode, TranslationPack } from '../i18n/translations';
import { AiGirlToken } from './AiGirlToken';

interface LineupModalProps {
  open: boolean;
  t: TranslationPack;
  locale: LocaleCode;
  lineup: readonly AiGirlId[];
  onApply: (nextLineup: AiGirlId[]) => void;
  onClose: () => void;
}

export function LineupModal({
  open,
  t,
  locale,
  lineup,
  onApply,
  onClose
}: LineupModalProps) {
  const [draft, setDraft] = useState<AiGirlId[]>([...lineup]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [previewCharId, setPreviewCharId] = useState<AiGirlId>(lineup[11] || 'ai-12');

  useEffect(() => {
    if (open) {
      setDraft([...lineup]);
      setSelectedIdx(null);
      setPreviewCharId(lineup[11] || 'ai-12');
    }
  }, [open, lineup]);

  if (!open) return null;

  const handleSlotTap = (idx: number) => {
    setPreviewCharId(draft[idx]);
    if (selectedIdx === null) {
      setSelectedIdx(idx);
      return;
    }
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    const next = [...draft];
    const tmp = next[selectedIdx];
    next[selectedIdx] = next[idx];
    next[idx] = tmp;
    setDraft(next);
    setSelectedIdx(null);
  };

  const handleShuffle = () => {
    const arr = [...draft];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setDraft(arr);
    setSelectedIdx(null);
    setPreviewCharId(arr[11]);
  };

  const handleReverse = () => {
    const rev = [...draft].reverse();
    setDraft(rev);
    setSelectedIdx(null);
    setPreviewCharId(rev[11]);
  };

  const handleReset = () => {
    setDraft([...DEFAULT_LINEUP]);
    setSelectedIdx(null);
    setPreviewCharId(DEFAULT_LINEUP[11]);
  };

  const previewGirl = AI_GIRL_MAP[previewCharId];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.lineup.title}>
      <div className="sheet-card lineup-sheet">
        <div className="sheet-header">
          <div className="sheet-title-wrap">
            <SlidersHorizontal size={19} className="icon-accent" />
            <h2>{t.lineup.title}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.board.close}>
            <X size={20} />
          </button>
        </div>

        <div className="sheet-body lineup-body">
          <div className="lineup-banner">
            <p className="lineup-subtitle">{t.lineup.subtitle}</p>
            <span className="variant-pill">
              <Sparkles size={12} />
              <span>{t.lineup.variantBadge}</span>
            </span>
          </div>

          {/* 3-Pose Preview Showcase for the currently tapped AI-girl */}
          <div className="pose-preview-card">
            <div className="pose-preview-head">
              <span className="pose-char-name">{previewGirl.names[locale]}</span>
              <span className="pose-char-trait">{previewGirl.traitShort[locale]}</span>
            </div>
            <div className="pose-trio">
              <div className="pose-box">
                <AiGirlToken characterId={previewCharId} variant="lv1" size={56} />
                <span className="pose-tag lv1">{t.lineup.lv1Pose}</span>
              </div>
              <div className="pose-box">
                <AiGirlToken characterId={previewCharId} variant="base" size={56} />
                <span className="pose-tag base">{t.lineup.midPose}</span>
              </div>
              <div className="pose-box">
                <AiGirlToken characterId={previewCharId} variant="lv12" size={56} highlightGold />
                <span className="pose-tag lv12">{t.lineup.lv12Pose}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="lineup-tools">
            <button type="button" className="mini-pill-btn" onClick={handleShuffle}>
              <Shuffle size={13} />
              <span>{t.lineup.shuffle}</span>
            </button>
            <button type="button" className="mini-pill-btn" onClick={handleReverse}>
              <ArrowDownUp size={13} />
              <span>{t.lineup.reverse}</span>
            </button>
            <button type="button" className="mini-pill-btn ghost" onClick={handleReset}>
              <RotateCcw size={13} />
              <span>{t.lineup.reset}</span>
            </button>
          </div>

          {/* 12 Customizable Slots (Tap 2 slots to swap!) */}
          <div className="lineup-grid">
            {draft.map((charId, idx) => {
              const spec = LEVEL_SPECS[idx];
              const girl = AI_GIRL_MAP[charId];
              const isSelected = selectedIdx === idx;
              const isFirst = idx === 0;
              const isLast = idx === 11;
              return (
                <button
                  key={`${idx}-${charId}`}
                  type="button"
                  className={`lineup-slot ${isSelected ? 'selected' : ''} ${isFirst ? 'slot-lv1' : ''} ${isLast ? 'slot-lv12' : ''}`}
                  onClick={() => handleSlotTap(idx)}
                >
                  <span className="slot-lv-badge">
                    Lv.{spec.level}
                    {isFirst ? ' ★' : isLast ? ' 👑' : ''}
                  </span>
                  <AiGirlToken characterId={charId} levelIndex={idx} size={46} />
                  <span className="slot-name">{girl.names[locale]}</span>
                </button>
              );
            })}
          </div>

          <p className="lineup-hint">
            {selectedIdx !== null
              ? t.lineup.tapTargetHint.replace('{lv}', String(selectedIdx + 1))
              : t.lineup.tapTwoHint}
          </p>

          <button
            type="button"
            className="play-again-btn full"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
          >
            <Check size={17} />
            <span>{t.lineup.applyBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
