import type { LocaleCode } from '../i18n/translations';
import { AI_GIRL_MAP, type AiGirlId } from '../game/aiGirls';

export interface LeaderboardEntry {
  id: string;
  displayName: string;
  bestScore: number;
  highestLevel: number; // 0..11
  ultimateCount: number;
  bossCharacter: AiGirlId;
  gamesPlayed: number;
  language: LocaleCode;
  updatedAtMs: number;
  isMe: boolean;
}

export interface GameRunRecord {
  id: string;
  score: number;
  highestLevel: number; // 0..11
  ultimateCount: number;
  bossCharacter: AiGirlId;
  maxCombo: number;
  merges: number;
  language: LocaleCode;
  createdAtMs: number;
}

export interface PlayerProfile {
  displayName: string;
  defaultName: string;
  hasCustomName: boolean;
  bestScore: number;
  highestLevel: number;
  ultimateCount: number;
  bossCharacter: AiGirlId;
  gamesPlayed: number;
  runsIncluded: boolean;
  runs: GameRunRecord[];
}

export interface SaveRunInput {
  score: number;
  highestLevel: number;
  ultimateCount: number;
  bossCharacter: AiGirlId;
  maxCombo: number;
  merges: number;
  language: LocaleCode;
  displayName?: string;
}

export interface SaveRunOutcome {
  saved: boolean;
  syncedCloud: boolean;
  isNewBest: boolean;
  displayName: string;
  run: GameRunRecord;
}

const LOCAL_NAME_KEY = 'fatfish_pop_pop_nickname_v1';
const LOCAL_RUNS_KEY = 'fatfish_pop_pop_runs_v1';
const LOCAL_BEST_KEY = 'fatfish_pop_pop_best_v1';

function clampInt(val: number, min: number, max: number): number {
  const n = Math.floor(Number.isFinite(val) ? val : min);
  return Math.max(min, Math.min(max, n));
}

function safeCharId(raw: unknown): AiGirlId {
  if (typeof raw === 'string' && raw in AI_GIRL_MAP) {
    return raw as AiGirlId;
  }
  return 'ai-12';
}

export function sanitizeNickname(raw: string | null | undefined): string {
  const stripped = (raw || '').replace(/[\x00-\x1f\x7f\u0080-\u009f]+/g, ' ').trim();
  const withoutEmail = stripped.includes('@') ? stripped.split('@')[0] : stripped;
  return withoutEmail.replace(/@/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
}

export function loadLocalNickname(): string {
  if (typeof window === 'undefined') return '';
  try {
    return sanitizeNickname(window.localStorage.getItem(LOCAL_NAME_KEY));
  } catch {
    return '';
  }
}

export function saveLocalNickname(name: string): void {
  if (typeof window === 'undefined') return;
  try {
    const clean = sanitizeNickname(name);
    if (clean) {
      window.localStorage.setItem(LOCAL_NAME_KEY, clean);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadLocalBest(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = Number.parseInt(window.localStorage.getItem(LOCAL_BEST_KEY) || '0', 10);
    return Number.isFinite(raw) && raw > 0 ? raw : 0;
  } catch {
    return 0;
  }
}

export function saveLocalBest(score: number): void {
  if (typeof window === 'undefined') return;
  try {
    const prev = loadLocalBest();
    if (score > prev) {
      window.localStorage.setItem(LOCAL_BEST_KEY, String(Math.floor(score)));
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadLocalRuns(): GameRunRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_RUNS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'))
      .map((r) => ({
        id: String(r.id || `local_${Math.random().toString(36).slice(2)}`),
        score: clampInt(Number(r.score || 0), 0, 999999),
        highestLevel: clampInt(Number(r.highestLevel ?? 0), 0, 11),
        ultimateCount: clampInt(Number(r.ultimateCount ?? 0), 0, 100),
        bossCharacter: safeCharId(r.bossCharacter),
        maxCombo: clampInt(Number(r.maxCombo || 0), 0, 50),
        merges: clampInt(Number(r.merges || 0), 0, 5000),
        language: (r.language as LocaleCode) || 'en',
        createdAtMs: Number(r.createdAtMs || Date.now())
      }))
      .sort((a, b) => b.createdAtMs - a.createdAtMs)
      .slice(0, 50);
  } catch {
    return [];
  }
}

export function saveLocalRuns(runs: GameRunRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_RUNS_KEY, JSON.stringify(runs.slice(0, 50)));
  } catch {
    // Ignore storage errors
  }
}

function mergeRuns(serverRuns: GameRunRecord[], localRuns: GameRunRecord[]): GameRunRecord[] {
  const byId = new Map<string, GameRunRecord>();
  for (const r of serverRuns) {
    byId.set(r.id, r);
  }
  for (const lr of localRuns) {
    if (byId.has(lr.id)) continue;
    // Avoid duplicating a local run that was already persisted with a server ID within 5s
    const duplicate = serverRuns.some(
      (sr) =>
        sr.score === lr.score &&
        sr.merges === lr.merges &&
        Math.abs(sr.createdAtMs - lr.createdAtMs) < 10000
    );
    if (!duplicate) {
      byId.set(lr.id, lr);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => b.createdAtMs - a.createdAtMs)
    .slice(0, 50);
}

export async function fetchGlobalLeaderboard(options?: { forceRefresh?: boolean }): Promise<{
  entries: LeaderboardEntry[];
  myRank: number | null;
}> {
  const url = options?.forceRefresh ? '/api/leaderboard?refresh=1' : '/api/leaderboard';
  const resp = await fetch(url, { cache: 'no-store' });
  if (!resp.ok) {
    throw new Error(`Leaderboard fetch failed: ${resp.status}`);
  }
  const data = (await resp.json()) as {
    entries?: Array<Record<string, unknown>>;
    myRank?: number | null;
  };
  const entries: LeaderboardEntry[] = (data.entries || []).map((e) => ({
    id: String(e.id || ''),
    displayName: String(e.displayName || 'PopPlayer'),
    bestScore: clampInt(Number(e.bestScore || 0), 0, 999999),
    highestLevel: clampInt(Number(e.highestLevel ?? 0), 0, 11),
    ultimateCount: clampInt(Number(e.ultimateCount ?? 0), 0, 10000),
    bossCharacter: safeCharId(e.bossCharacter),
    gamesPlayed: clampInt(Number(e.gamesPlayed || 1), 0, 100000),
    language: (e.language as LocaleCode) || 'en',
    updatedAtMs: Number(e.updatedAtMs || Date.now()),
    isMe: Boolean(e.isMe)
  }));
  return {
    entries,
    myRank: typeof data.myRank === 'number' ? data.myRank : null
  };
}

export async function fetchMyProfile(options?: { includeRuns?: boolean }): Promise<PlayerProfile> {
  const includeRuns = options?.includeRuns ?? true;
  const localRuns = loadLocalRuns();
  const localBest = loadLocalBest();
  const localName = loadLocalNickname();

  const url = includeRuns ? '/api/me' : '/api/me?includeRuns=false';
  const resp = await fetch(url, { cache: 'no-store' });
  if (!resp.ok) {
    throw new Error(`Profile fetch failed: ${resp.status}`);
  }
  const data = (await resp.json()) as Record<string, unknown>;
  const runsIncluded =
    typeof data.runsIncluded === 'boolean' ? data.runsIncluded : Array.isArray(data.runs);

  let finalRuns = localRuns;
  if (includeRuns && runsIncluded && Array.isArray(data.runs)) {
    const serverRuns: GameRunRecord[] = data.runs.map((r: Record<string, unknown>) => ({
      id: String(r.id || ''),
      score: clampInt(Number(r.score || 0), 0, 999999),
      highestLevel: clampInt(Number(r.highestLevel ?? 0), 0, 11),
      ultimateCount: clampInt(Number(r.ultimateCount ?? 0), 0, 100),
      bossCharacter: safeCharId(r.bossCharacter),
      maxCombo: clampInt(Number(r.maxCombo || 0), 0, 50),
      merges: clampInt(Number(r.merges || 0), 0, 5000),
      language: (r.language as LocaleCode) || 'en',
      createdAtMs: Number(r.createdAtMs || Date.now())
    }));
    finalRuns = mergeRuns(serverRuns, localRuns);
    saveLocalRuns(finalRuns);
  }

  const serverBest = clampInt(Number(data.bestScore || 0), 0, 999999);
  const bestScore = Math.max(serverBest, localBest);
  const defaultName = String(data.defaultName || 'PopPlayer');
  const serverHasCustom = Boolean(data.hasCustomName);
  const serverName = sanitizeNickname(String(data.displayName || ''));
  const resolvedName = serverHasCustom ? serverName : localName || serverName || defaultName;

  if (bestScore > 0) saveLocalBest(bestScore);
  if (serverHasCustom && serverName) saveLocalNickname(serverName);

  return {
    displayName: resolvedName,
    defaultName,
    hasCustomName: serverHasCustom || Boolean(localName),
    bestScore,
    highestLevel: clampInt(Number(data.highestLevel ?? 0), 0, 11),
    ultimateCount: clampInt(Number(data.ultimateCount ?? 0), 0, 10000),
    bossCharacter: safeCharId(data.bossCharacter),
    gamesPlayed: Math.max(clampInt(Number(data.gamesPlayed || 0), 0, 100000), finalRuns.length),
    runsIncluded: includeRuns && runsIncluded,
    runs: finalRuns
  };
}

export async function saveGameResult(input: SaveRunInput): Promise<SaveRunOutcome> {
  const score = clampInt(input.score, 0, 999999);
  const highestLevel = clampInt(input.highestLevel, 0, 11);
  const ultimateCount = highestLevel === 11 ? clampInt(input.ultimateCount, 0, 100) : 0;
  const bossCharacter = safeCharId(input.bossCharacter);
  const maxCombo = clampInt(input.maxCombo, 0, 50);
  const merges = clampInt(input.merges, 0, 5000);
  const explicitInputName = sanitizeNickname(input.displayName);
  const localSavedName = loadLocalNickname();
  const preferredName =
    (explicitInputName && explicitInputName !== 'PopPlayer' ? explicitInputName : '') ||
    (localSavedName && localSavedName !== 'PopPlayer' ? localSavedName : '');

  const prevBest = loadLocalBest();
  const localRun: GameRunRecord = {
    id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    score,
    highestLevel,
    ultimateCount,
    bossCharacter,
    maxCombo,
    merges,
    language: input.language,
    createdAtMs: Date.now()
  };

  // Persist immediately to local storage so zero runs are ever lost offline
  const nextLocalRuns = [localRun, ...loadLocalRuns()].slice(0, 50);
  saveLocalRuns(nextLocalRuns);
  if (score > prevBest) saveLocalBest(score);

  try {
    const resp = await fetch('/api/runs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        score,
        highestLevel,
        ultimateCount,
        bossCharacter,
        maxCombo,
        merges,
        language: input.language,
        displayName: preferredName || undefined
      })
    });
    if (!resp.ok) {
      throw new Error(`POST /api/runs failed: ${resp.status}`);
    }
    const data = (await resp.json()) as {
      isNewBest?: boolean;
      displayName?: string;
      run?: GameRunRecord;
    };
    const finalRun = data.run?.id ? data.run : localRun;
    const syncedRuns = mergeRuns([finalRun], loadLocalRuns());
    saveLocalRuns(syncedRuns);
    const resolvedName = sanitizeNickname(data.displayName) || preferredName;
    return {
      saved: true,
      syncedCloud: true,
      isNewBest: Boolean(data.isNewBest) || score > prevBest,
      displayName: resolvedName,
      run: finalRun
    };
  } catch {
    return {
      saved: true,
      syncedCloud: false,
      isNewBest: score > prevBest,
      displayName: preferredName,
      run: localRun
    };
  }
}

export async function updatePlayerNickname(
  newName: string,
  language: LocaleCode,
  bossCharacter: AiGirlId
): Promise<{ ok: boolean; displayName: string }> {
  const cleaned = sanitizeNickname(newName);
  if (cleaned.length < 1 || cleaned.length > 24) {
    return { ok: false, displayName: '' };
  }
  saveLocalNickname(cleaned);

  const resp = await fetch('/api/profile', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      displayName: cleaned,
      language,
      bossCharacter: safeCharId(bossCharacter)
    })
  });
  if (!resp.ok) {
    throw new Error(`PATCH /api/profile failed: ${resp.status}`);
  }
  const data = (await resp.json()) as { ok?: boolean; displayName?: string };
  const finalName = sanitizeNickname(data.displayName) || cleaned;
  saveLocalNickname(finalName);
  return { ok: Boolean(data.ok), displayName: finalName };
}
