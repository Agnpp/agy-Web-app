import {
  AI_GIRL_MAP,
  getAiGirlLevelUrl,
  getAiGirlVariantUrl,
  type AiGirlId,
  type VariantKey
} from '../game/aiGirls';

interface AiGirlTokenProps {
  characterId: AiGirlId;
  levelIndex?: number;
  variant?: VariantKey;
  size?: number;
  className?: string;
  title?: string;
  highlightGold?: boolean;
}

export function AiGirlToken({
  characterId,
  levelIndex = 1,
  variant,
  size = 32,
  className,
  title,
  highlightGold = false
}: AiGirlTokenProps) {
  const girl = AI_GIRL_MAP[characterId];
  const src = variant
    ? getAiGirlVariantUrl(characterId, variant)
    : getAiGirlLevelUrl(characterId, levelIndex);

  const isUltimate = highlightGold || variant === 'lv12' || levelIndex === 11;

  return (
    <span
      className={`ai-token-circle ${isUltimate ? 'ultimate' : ''} ${className || ''}`}
      style={{
        width: size,
        height: size,
        borderColor: isUltimate ? '#FACC15' : girl.accentColor,
        boxShadow: isUltimate
          ? '0 0 10px rgba(250, 204, 21, 0.45)'
          : `0 0 6px ${girl.accentColor}44`
      }}
      title={title}
    >
      <img
        src={src}
        alt={title || characterId}
        width={size}
        height={size}
        loading="eager"
        decoding="async"
        draggable={false}
      />
    </span>
  );
}
