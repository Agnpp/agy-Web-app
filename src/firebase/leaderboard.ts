import {
  addDoc,
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
  type Unsubscribe
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  signInWithGoogle,
  type SignInResult
} from './config';
import type { LocaleCode } from '../i18n/translations';
import { AI_GIRL_MAP, type AiGirlId } from '../game/aiGirls';

export interface LeaderboardEntry {
  id: string;
  ownerId: string;
  displayName: string;
  bestScore: number;
  highestLevel: number; // 0..11
  ultimateCount: number;
  bossCharacter: AiGirlId;
  gamesPlayed: number;
  language: LocaleCode;
  updatedAtMs: number;
}

export interface GameRunRecord {
  id: string;
  ownerId: string;
  score: number;
  highestLevel: number; // 0..11
  ultimateCount: number;
  bossCharacter: AiGirlId;
  maxCombo: number;
  merges: number;
  language: LocaleCode;
  createdAtMs: number;
}

export interface SaveRunInput {
  score: number;
  highestLevel: number;
  ultimateCount: number;
  bossCharacter: AiGirlId;
  maxCombo: number;
  merges: number;
  language: LocaleCode;
}

export interface SaveRunOutcome {
  saved: boolean;
  isNewBest: boolean;
  authPrompt?: SignInResult;
}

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
  // Strip all ASCII control characters (0x00-0x1F, 0x7F) and '@' to keep public leaderboard PII-free
  const stripped = (raw || '').replace(/[\x00-\x1f\x7f]+/g, ' ').trim();
  const withoutEmail = stripped.includes('@') ? stripped.split('@')[0] : stripped;
  const cleaned = withoutEmail.replace(/@/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  return cleaned.length > 0 ? cleaned : 'PopPlayer';
}

function toMillis(ts: unknown): number {
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as Timestamp).toMillis === 'function') {
    return (ts as Timestamp).toMillis();
  }
  return Date.now();
}

export function subscribeGlobalLeaderboard(
  onData: (entries: LeaderboardEntry[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'pop_pop_leaderboard'), orderBy('bestScore', 'desc'), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items: LeaderboardEntry[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: String(data.ownerId || d.id),
          displayName: String(data.displayName || 'PopPlayer'),
          bestScore: Number(data.bestScore || 0),
          highestLevel: clampInt(Number(data.highestLevel ?? 0), 0, 11),
          ultimateCount: Number(data.ultimateCount ?? 0),
          bossCharacter: safeCharId(data.bossCharacter),
          gamesPlayed: Number(data.gamesPlayed || 1),
          language: (data.language as LocaleCode) || 'en',
          updatedAtMs: toMillis(data.updatedAt)
        };
      });
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'pop_pop_leaderboard');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeMyRuns(
  uid: string,
  onData: (runs: GameRunRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const q = query(collection(db, 'pop_pop_runs'), where('ownerId', '==', uid), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items: GameRunRecord[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: String(data.ownerId || uid),
            score: Number(data.score || 0),
            highestLevel: clampInt(Number(data.highestLevel ?? 0), 0, 11),
            ultimateCount: Number(data.ultimateCount ?? 0),
            bossCharacter: safeCharId(data.bossCharacter),
            maxCombo: Number(data.maxCombo || 0),
            merges: Number(data.merges || 0),
            language: (data.language as LocaleCode) || 'en',
            createdAtMs: toMillis(data.createdAt)
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'pop_pop_runs');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function saveGameResult(input: SaveRunInput): Promise<SaveRunOutcome> {
  let user = auth.currentUser;
  if (!user) {
    const authPrompt = await signInWithGoogle();
    if (!authPrompt.user) {
      return { saved: false, isNewBest: false, authPrompt };
    }
    user = authPrompt.user;
  }

  const uid = user.uid;
  const score = clampInt(input.score, 0, 999999);
  const highestLevel = clampInt(input.highestLevel, 0, 11);
  const rawUltimates = clampInt(input.ultimateCount, 0, 100);
  const ultimateCount = highestLevel === 11 ? rawUltimates : 0;
  const bossCharacter = safeCharId(input.bossCharacter);
  const maxCombo = clampInt(input.maxCombo, 0, 50);
  const merges = clampInt(input.merges, 0, 5000);

  try {
    await addDoc(collection(db, 'pop_pop_runs'), {
      ownerId: uid,
      score,
      highestLevel,
      ultimateCount,
      bossCharacter,
      maxCombo,
      merges,
      language: input.language,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'pop_pop_runs');
  }

  const boardRef = doc(db, 'pop_pop_leaderboard', uid);
  let isNewBest = false;
  try {
    const existing = await getDoc(boardRef);
    if (existing.exists()) {
      const prev = existing.data();
      const prevBest = clampInt(Number(prev.bestScore || 0), 0, 999999);
      const prevHighest = clampInt(Number(prev.highestLevel ?? 0), 0, 11);
      const prevUltimates = clampInt(Number(prev.ultimateCount ?? 0), 0, 10000);
      const prevGames = clampInt(Number(prev.gamesPlayed || 1), 1, 100000);
      isNewBest = score > prevBest;
      const nextHighest = Math.max(prevHighest, highestLevel);
      const nextUltimates =
        nextHighest === 11 ? clampInt(prevUltimates + ultimateCount, 0, 10000) : 0;

      await setDoc(boardRef, {
        ownerId: uid,
        displayName: sanitizeNickname(
          typeof prev.displayName === 'string' ? prev.displayName : user.displayName
        ),
        bestScore: Math.max(prevBest, score),
        highestLevel: nextHighest,
        ultimateCount: nextUltimates,
        bossCharacter,
        gamesPlayed: clampInt(prevGames + 1, 1, 100000),
        language: input.language,
        updatedAt: serverTimestamp()
      });
    } else {
      isNewBest = true;
      await setDoc(boardRef, {
        ownerId: uid,
        displayName: sanitizeNickname(user.displayName),
        bestScore: score,
        highestLevel,
        ultimateCount,
        bossCharacter,
        gamesPlayed: 1,
        language: input.language,
        updatedAt: serverTimestamp()
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `pop_pop_leaderboard/${uid}`);
  }

  return { saved: true, isNewBest };
}

export async function updatePlayerNickname(
  newName: string,
  language: LocaleCode,
  bossCharacter: AiGirlId
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;
  const cleaned = sanitizeNickname(newName);
  if (cleaned.length < 1 || cleaned.length > 24) return false;

  const uid = user.uid;
  const boardRef = doc(db, 'pop_pop_leaderboard', uid);
  try {
    const existing = await getDoc(boardRef);
    if (existing.exists()) {
      await updateDoc(boardRef, {
        displayName: cleaned,
        language,
        bossCharacter: safeCharId(bossCharacter),
        updatedAt: serverTimestamp()
      });
    } else {
      await setDoc(boardRef, {
        ownerId: uid,
        displayName: cleaned,
        bestScore: 0,
        highestLevel: 0,
        ultimateCount: 0,
        bossCharacter: safeCharId(bossCharacter),
        gamesPlayed: 1,
        language,
        updatedAt: serverTimestamp()
      });
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `pop_pop_leaderboard/${uid}`);
  }
}
