import type { LocaleCode } from '../i18n/translations';

export type AiGirlId =
  | 'ai-01'
  | 'ai-02'
  | 'ai-03'
  | 'ai-04'
  | 'ai-05'
  | 'ai-06'
  | 'ai-07'
  | 'ai-08'
  | 'ai-09'
  | 'ai-10'
  | 'ai-11'
  | 'ai-12';

export type VariantKey = 'lv1' | 'base' | 'lv12';

export interface AiGirlDef {
  id: AiGirlId;
  accentColor: string;
  glowColor: string;
  splashColor: string;
  names: Record<LocaleCode, string>;
  traitShort: Record<LocaleCode, string>;
}

export interface LevelSpec {
  level: number; // 1..12
  index: number; // 0..11
  radius: number;
  score: number;
  variant: VariantKey;
  motionStyle:
    | 'shy-bob'
    | 'gentle-sway'
    | 'hop-pulse'
    | 'spark-tilt'
    | 'aura-glow'
    | 'sovereign-halo';
}

export const AI_GIRLS: readonly AiGirlDef[] = [
  {
    id: 'ai-01',
    accentColor: '#3B82F6',
    glowColor: '#93C5FD',
    splashColor: '#60A5FA',
    names: {
      'zh-CN': '蓝鲸女仆',
      'zh-TW': '藍鯨女僕',
      en: 'Whale Maid',
      ja: 'クジラメイド',
      ko: '고래 메이드',
      es: 'Mucama Ballena'
    },
    traitShort: {
      'zh-CN': '蓝发鲸耳 · 蝴蝶结女仆',
      'zh-TW': '藍髮鯨耳 · 蝴蝶結女僕',
      en: 'Cobalt whale-fin maid',
      ja: '青髪クジラ耳メイド',
      ko: '파란 고래귀 메이드',
      es: 'Aletas azules y lazos'
    }
  },
  {
    id: 'ai-02',
    accentColor: '#F97316',
    glowColor: '#FDBA74',
    splashColor: '#FB923C',
    names: {
      'zh-CN': '橙花小橘',
      'zh-TW': '橙花小橘',
      en: 'Amber Daisy',
      ja: 'オレンジ花娘',
      ko: '오렌지 데이지',
      es: 'Margarita Ámbar'
    },
    traitShort: {
      'zh-CN': '暖橙雏菊 · 黑丝带发卡',
      'zh-TW': '暖橙雛菊 · 黑絲帶髮夾',
      en: 'Pumpkin daisy & ribbon',
      ja: '橙髪デイジー黒リボン',
      ko: '주황 데이지 검은리본',
      es: 'Flor ámbar y lazo negro'
    }
  },
  {
    id: 'ai-03',
    accentColor: '#A78BFA',
    glowColor: '#DDD6FE',
    splashColor: '#C4B5FD',
    names: {
      'zh-CN': '霜角龙娘',
      'zh-TW': '霜角龍娘',
      en: 'Frost Dragon',
      ja: '白角ドラゴン',
      ko: '서리 용소녀',
      es: 'Dragona Escarcha'
    },
    traitShort: {
      'zh-CN': '雪白龙角 · 中国结流苏',
      'zh-TW': '雪白龍角 · 中國結流蘇',
      en: 'Snow horns & silk knot',
      ja: '白髪ツノ＆飾り結び',
      ko: '하얀 뿔과 매듭 장식',
      es: 'Cuernos nieve y nudo'
    }
  },
  {
    id: 'ai-04',
    accentColor: '#C084FC',
    glowColor: '#F0ABFC',
    splashColor: '#E879F9',
    names: {
      'zh-CN': '星辰猫娘',
      'zh-TW': '星辰貓娘',
      en: 'Starry Neko',
      ja: 'スター猫娘',
      ko: '별빛 고양이',
      es: 'Neko Estelar'
    },
    traitShort: {
      'zh-CN': '紫粉渐变 · 四角星猫耳',
      'zh-TW': '紫粉漸層 · 四角星貓耳',
      en: 'Violet-pink starry cat',
      ja: '紫ピンク星ピン猫耳',
      ko: '보라분홍 별핀 냥이',
      es: 'Orejas gato y estrella'
    }
  },
  {
    id: 'ai-05',
    accentColor: '#F59E0B',
    glowColor: '#FDE68A',
    splashColor: '#FBBF24',
    names: {
      'zh-CN': '月冠小魔',
      'zh-TW': '月冠小魔',
      en: 'Luna Imp',
      ja: 'ルナ小悪魔',
      ko: '루나 꼬마악마',
      es: 'Diablilla Luna'
    },
    traitShort: {
      'zh-CN': '金发双马尾 · 月冠蝠翼结',
      'zh-TW': '金髮雙馬尾 · 月冠蝠翼結',
      en: 'Blonde crown & bat bows',
      ja: '金髪ツインテ月冠コウモリ',
      ko: '금발 초승달 왕관 박쥐',
      es: 'Corona lunar y alitas'
    }
  },
  {
    id: 'ai-06',
    accentColor: '#64748B',
    glowColor: '#CBD5E1',
    splashColor: '#94A3B8',
    names: {
      'zh-CN': '眠猫Z酱',
      'zh-TW': '眠貓Z醬',
      en: 'Sleepy Z-Cat',
      ja: 'ねむ猫Zちゃん',
      ko: '졸린 Z냥이',
      es: 'Gatita Z'
    },
    traitShort: {
      'zh-CN': '黑猫眼罩 · 方形 Z 徽章',
      'zh-TW': '黑貓眼罩 · 方形 Z 徽章',
      en: 'Sleep mask & Z pin cat',
      ja: '黒猫アイマスク＆Zピン',
      ko: '수면안대 Z배지 흑냥이',
      es: 'Antifaz y broche Z'
    }
  },
  {
    id: 'ai-07',
    accentColor: '#60A5FA',
    glowColor: '#BAE6FD',
    splashColor: '#38BDF8',
    names: {
      'zh-CN': '棱镜女仆',
      'zh-TW': '稜鏡女僕',
      en: 'Prism Maid',
      ja: 'プリズムメイド',
      ko: '프리즘 메이드',
      es: 'Mucama Prisma'
    },
    traitShort: {
      'zh-CN': '银白冰蓝 · 彩虹三棱镜',
      'zh-TW': '銀白冰藍 · 彩虹三稜鏡',
      en: 'Silver rainbow prism',
      ja: '銀髪レインボープリズム',
      ko: '은발 무지개 프리즘',
      es: 'Prisma arcoíris plateado'
    }
  },
  {
    id: 'ai-08',
    accentColor: '#6366F1',
    glowColor: '#A5B4FC',
    splashColor: '#818CF8',
    names: {
      'zh-CN': '紫花贝雷',
      'zh-TW': '紫花貝雷',
      en: 'Indigo Bloom',
      ja: 'すみれベレー',
      ko: '인디고 베레',
      es: 'Boina Índigo'
    },
    traitShort: {
      'zh-CN': '蓝紫侧辫 · 白花流苏帽',
      'zh-TW': '藍紫側辮 · 白花流蘇帽',
      en: 'Periwinkle braid & beret',
      ja: '紫三つ編み＆花ベレー帽',
      ko: '청보라 땋은머리 베레모',
      es: 'Trenza índigo y boina'
    }
  },
  {
    id: 'ai-09',
    accentColor: '#D9A87E',
    glowColor: '#FDE68A',
    splashColor: '#38BDF8',
    names: {
      'zh-CN': '无限绒狐',
      'zh-TW': '無限絨狐',
      en: 'Infinity Fox',
      ja: 'ムゲンきつね',
      ko: '인피니티 여우',
      es: 'Zorrita Infinito'
    },
    traitShort: {
      'zh-CN': '奶白长耳 · 蓝色 ∞ 发卡',
      'zh-TW': '奶白長耳 · 藍色 ∞ 髮夾',
      en: 'Cream fox ears & ∞ clip',
      ja: 'クリーム狐耳＆∞ピン',
      ko: '크림 여우귀 ∞ 헤어핀',
      es: 'Orejas crema y clip ∞'
    }
  },
  {
    id: 'ai-10',
    accentColor: '#475569',
    glowColor: '#94A3B8',
    splashColor: '#6EE7B7',
    names: {
      'zh-CN': '墨鲸女仆',
      'zh-TW': '墨鯨女僕',
      en: 'Obsidian Maid',
      ja: 'くろクジラ娘',
      ko: '흑고래 메이드',
      es: 'Mucama Obsidiana'
    },
    traitShort: {
      'zh-CN': '墨黑鲸耳 · 灰绿丝带结',
      'zh-TW': '墨黑鯨耳 · 灰綠絲帶結',
      en: 'Charcoal whale maid',
      ja: '黒髪クジラ耳＆緑リボン',
      ko: '흑발 고래귀 세이지리본',
      es: 'Obsidiana y lazos salvia'
    }
  },
  {
    id: 'ai-11',
    accentColor: '#22D3EE',
    glowColor: '#A5F3FC',
    splashColor: '#22D3EE',
    names: {
      'zh-CN': '青环马尾',
      'zh-TW': '青環馬尾',
      en: 'Cyan Loop',
      ja: 'シアンテール',
      ko: '시안 포니테일',
      es: 'Coleta Cian'
    },
    traitShort: {
      'zh-CN': '紫青渐变 · 青色圆环侧马尾',
      'zh-TW': '紫青漸層 · 青色圓環側馬尾',
      en: 'Violet-cyan ring ponytail',
      ja: '紫シアン高サイドテール',
      ko: '보라민트 링 사이드테일',
      es: 'Coleta violeta y aro cian'
    }
  },
  {
    id: 'ai-12',
    accentColor: '#FB7185',
    glowColor: '#FBCFE8',
    splashColor: '#F472B6',
    names: {
      'zh-CN': '蜜桃画师',
      'zh-TW': '蜜桃畫師',
      en: 'Peach Beret',
      ja: 'ピーチベレー',
      ko: '피치 베레',
      es: 'Boina Durazno'
    },
    traitShort: {
      'zh-CN': '桃粉渐变 · 奶油画师贝雷帽',
      'zh-TW': '桃粉漸層 · 奶油畫師貝雷帽',
      en: 'Peach artist beret & bows',
      ja: '桃ピンク双リボンベレー',
      ko: '복숭아 화가 베레모 리본',
      es: 'Boina crema y lazos rosa'
    }
  }
] as const;

export const AI_GIRL_MAP: Record<AiGirlId, AiGirlDef> = Object.fromEntries(
  AI_GIRLS.map((g) => [g.id, g])
) as Record<AiGirlId, AiGirlDef>;

export const DEFAULT_LINEUP: readonly AiGirlId[] = AI_GIRLS.map((g) => g.id);

export const LEVEL_SPECS: readonly LevelSpec[] = [
  { level: 1, index: 0, radius: 16, score: 1, variant: 'lv1', motionStyle: 'shy-bob' },
  { level: 2, index: 1, radius: 21, score: 3, variant: 'base', motionStyle: 'gentle-sway' },
  { level: 3, index: 2, radius: 26, score: 6, variant: 'base', motionStyle: 'gentle-sway' },
  { level: 4, index: 3, radius: 32, score: 10, variant: 'base', motionStyle: 'hop-pulse' },
  { level: 5, index: 4, radius: 39, score: 15, variant: 'base', motionStyle: 'hop-pulse' },
  { level: 6, index: 5, radius: 46, score: 21, variant: 'base', motionStyle: 'spark-tilt' },
  { level: 7, index: 6, radius: 54, score: 28, variant: 'base', motionStyle: 'spark-tilt' },
  { level: 8, index: 7, radius: 63, score: 36, variant: 'base', motionStyle: 'aura-glow' },
  { level: 9, index: 8, radius: 72, score: 45, variant: 'base', motionStyle: 'aura-glow' },
  { level: 10, index: 9, radius: 82, score: 55, variant: 'base', motionStyle: 'aura-glow' },
  { level: 11, index: 10, radius: 93, score: 75, variant: 'base', motionStyle: 'aura-glow' },
  { level: 12, index: 11, radius: 106, score: 120, variant: 'lv12', motionStyle: 'sovereign-halo' }
] as const;

export const MAX_SPAWN_LEVEL_INDEX = 4; // Lv.1..Lv.5 spawnable
export const MAX_LEVEL_INDEX = 11; // Lv.12 Ultimate!
export const DOUBLE_ULTIMATE_BONUS = 360;

export function getVariantForLevel(levelIndex: number): VariantKey {
  if (levelIndex <= 0) return 'lv1';
  if (levelIndex >= MAX_LEVEL_INDEX) return 'lv12';
  return 'base';
}

export const SPRITE_ASSET_VERSION = '2';

export function getAiGirlVariantUrl(id: AiGirlId, variant: VariantKey): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}ai-girls/${id}/${variant}.webp?v=${SPRITE_ASSET_VERSION}`;
}

export function getAiGirlLevelUrl(id: AiGirlId, levelIndex: number): string {
  return getAiGirlVariantUrl(id, getVariantForLevel(levelIndex));
}

const LINEUP_STORAGE_KEY = 'fatfish_pop_pop_lineup_v1';

export function isValidLineup(arr: unknown): arr is AiGirlId[] {
  if (!Array.isArray(arr) || arr.length !== 12) return false;
  const seen = new Set<string>();
  for (const item of arr) {
    if (typeof item !== 'string' || !(item in AI_GIRL_MAP) || seen.has(item)) {
      return false;
    }
    seen.add(item);
  }
  return true;
}

export function loadSavedLineup(): AiGirlId[] {
  if (typeof window === 'undefined') return [...DEFAULT_LINEUP];
  try {
    const raw = window.localStorage.getItem(LINEUP_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isValidLineup(parsed)) {
        return [...parsed];
      }
    }
  } catch {
    // Ignore storage errors
  }
  return [...DEFAULT_LINEUP];
}

export function saveLineupPreference(lineup: AiGirlId[]): void {
  if (typeof window === 'undefined' || !isValidLineup(lineup)) return;
  try {
    window.localStorage.setItem(LINEUP_STORAGE_KEY, JSON.stringify(lineup));
  } catch {
    // Ignore storage errors
  }
}

// Lightweight global sprite cache for 60fps Canvas 2D rendering
const spriteCache = new Map<string, HTMLImageElement>();

export function getOrLoadSprite(
  id: AiGirlId,
  variant: VariantKey,
  onReady?: () => void
): HTMLImageElement | null {
  const key = `${id}:${variant}`;
  const existing = spriteCache.get(key);
  if (existing) {
    return existing.complete && existing.naturalWidth > 0 ? existing : null;
  }
  if (typeof Image === 'undefined') return null;

  const img = new Image();
  img.decoding = 'async';
  img.onload = () => {
    onReady?.();
  };
  img.src = getAiGirlVariantUrl(id, variant);
  spriteCache.set(key, img);
  return img.complete && img.naturalWidth > 0 ? img : null;
}

export function preloadLineupSprites(lineup: readonly AiGirlId[], onEach?: () => void): void {
  lineup.forEach((id, idx) => {
    getOrLoadSprite(id, getVariantForLevel(idx), onEach);
  });
}

export function preloadAll36Sprites(): void {
  for (const g of AI_GIRLS) {
    getOrLoadSprite(g.id, 'lv1');
    getOrLoadSprite(g.id, 'base');
    getOrLoadSprite(g.id, 'lv12');
  }
}
