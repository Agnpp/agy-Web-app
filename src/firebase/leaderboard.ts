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

export interface LeaderboardEntry {
  id: string;
  ownerId: string;
  displayName: string;
  bestScore: number;
  highestCreature: number;
  kingCount: number;
  gamesPlayed: number;
  language: LocaleCode;
  updatedAtMs: number;
}

export interface GameRunRecord {
  id: string;
  ownerId: string;
  score: number;
  highestCreature: number;
  kingCount: number;
  maxCombo: number;
  merges: number;
  language: LocaleCode;
  createdAtMs: number;
}

export interface SaveRunInput {
  score: number;
  highestCreature: number;
  kingCount: number;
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

export function sanitizeNickname(raw: string | null | undefined): string {
  const trimmed = (raw || '').replace(/[\r\n\t]+/g, ' ').trim();
  const withoutEmail = trimmed.includes('@') ? trimmed.split('@')[0] : trimmed;
  const cleaned = withoutEmail.replace(/@/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  return cleaned.length > 0 ? cleaned : 'OceanDiver';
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
  const q = query(collection(db, 'leaderboard'), orderBy('bestScore', 'desc'), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items: LeaderboardEntry[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: String(data.ownerId || d.id),
          displayName: String(data.displayName || 'OceanDiver'),
          bestScore: Number(data.bestScore || 0),
          highestCreature: Number(data.highestCreature ?? 0),
          kingCount: Number(data.kingCount ?? 0),
          gamesPlayed: Number(data.gamesPlayed || 1),
          language: (data.language as LocaleCode) || 'en',
          updatedAtMs: toMillis(data.updatedAt)
        };
      });
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'leaderboard');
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
  const q = query(collection(db, 'runs'), where('ownerId', '==', uid), limit(50));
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
            highestCreature: Number(data.highestCreature ?? 0),
            kingCount: Number(data.kingCount ?? 0),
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
        handleFirestoreError(err, OperationType.LIST, 'runs');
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
  const highestCreature = clampInt(input.highestCreature, 0, 10);
  const rawKings = clampInt(input.kingCount, 0, 100);
  const kingCount = highestCreature === 10 ? rawKings : 0;
  const maxCombo = clampInt(input.maxCombo, 0, 50);
  const merges = clampInt(input.merges, 0, 5000);

  // 1. Record private match run
  try {
    await addDoc(collection(db, 'runs'), {
      ownerId: uid,
      score,
      highestCreature,
      kingCount,
      maxCombo,
      merges,
      language: input.language,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'runs');
  }

  // 2. Upsert public leaderboard entry
  const boardRef = doc(db, 'leaderboard', uid);
  let isNewBest = false;
  try {
    const existing = await getDoc(boardRef);
    if (existing.exists()) {
      const prev = existing.data();
      const prevBest = clampInt(Number(prev.bestScore || 0), 0, 999999);
      const prevHighest = clampInt(Number(prev.highestCreature ?? 0), 0, 10);
      const prevKings = clampInt(Number(prev.kingCount ?? 0), 0, 10000);
      const prevGames = clampInt(Number(prev.gamesPlayed || 1), 1, 100000);
      isNewBest = score > prevBest;
      const nextHighest = Math.max(prevHighest, highestCreature);
      const nextKings = nextHighest === 10 ? clampInt(prevKings + kingCount, 0, 10000) : 0;

      await setDoc(boardRef, {
        ownerId: uid,
        displayName: sanitizeNickname(typeof prev.displayName === 'string' ? prev.displayName : user.displayName),
        bestScore: Math.max(prevBest, score),
        highestCreature: nextHighest,
        kingCount: nextKings,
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
        highestCreature,
        kingCount,
        gamesPlayed: 1,
        language: input.language,
        updatedAt: serverTimestamp()
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `leaderboard/${uid}`);
  }

  return { saved: true, isNewBest };
}

export async function updatePlayerNickname(
  newName: string,
  language: LocaleCode
): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;
  const cleaned = sanitizeNickname(newName);
  if (cleaned.length < 1 || cleaned.length > 24) return false;

  const uid = user.uid;
  const boardRef = doc(db, 'leaderboard', uid);
  try {
    const existing = await getDoc(boardRef);
    if (existing.exists()) {
      // Profile-only update branch (preserves all stats untouched)
      await updateDoc(boardRef, {
        displayName: cleaned,
        language,
        updatedAt: serverTimestamp()
      });
    } else {
      await setDoc(boardRef, {
        ownerId: uid,
        displayName: cleaned,
        bestScore: 0,
        highestCreature: 0,
        kingCount: 0,
        gamesPlayed: 1,
        language,
        updatedAt: serverTimestamp()
      });
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `leaderboard/${uid}`);
  }
}
