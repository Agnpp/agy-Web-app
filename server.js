import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const homeDir = path.join(__dirname, 'home');
const distDir = path.join(__dirname, 'dist');
const petDir = path.join(__dirname, 'pet-dist');
const patDir = path.join(__dirname, 'pat-dist');
const shootDir = path.join(__dirname, 'shoot-dist');

// Load Firebase/Firestore identifiers from workspace config with env overrides
let configProjectId = 'perceptive-mason-wtpdm';
let configDatabaseId = 'suika-merge-db';
try {
  const rawCfg = fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8');
  const parsedCfg = JSON.parse(rawCfg);
  if (typeof parsedCfg.projectId === 'string' && parsedCfg.projectId) {
    configProjectId = parsedCfg.projectId;
  }
  if (typeof parsedCfg.firestoreDatabaseId === 'string' && parsedCfg.firestoreDatabaseId) {
    configDatabaseId = parsedCfg.firestoreDatabaseId;
  }
} catch {
  // Use defaults if config file is absent
}

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || configProjectId;
const DATABASE_ID = process.env.FIRESTORE_DATABASE_ID || configDatabaseId;
const USE_FIRESTORE_REST = Boolean(process.env.K_SERVICE || process.env.USE_FIRESTORE_REST === '1');
const FIRESTORE_DOCS_BASE = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(PROJECT_ID)}/databases/${encodeURIComponent(DATABASE_ID)}/documents`;

const VALID_LOCALES = new Set(['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es']);
const VALID_AI_GIRLS = new Set([
  'ai-01', 'ai-02', 'ai-03', 'ai-04', 'ai-05', 'ai-06',
  'ai-07', 'ai-08', 'ai-09', 'ai-10', 'ai-11', 'ai-12'
]);

// --- IP Normalization & Privacy-Safe Opaque Player ID ---

function isPrivateIp(ip) {
  if (!ip) return true;
  if (ip === '::1' || ip === '127.0.0.1' || ip.startsWith('127.')) return true;
  if (ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('169.254.')) return true;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) return true;
  const lower = ip.toLowerCase();
  if (lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80:')) return true;
  return false;
}

function expandIpv6Prefix64(ip) {
  // Collapse IPv6 to its /64 network prefix so mobile devices rotating privacy IIDs keep the same identity
  const bare = ip.split('%')[0].toLowerCase();
  const [leftRaw, rightRaw] = bare.split('::');
  const left = leftRaw ? leftRaw.split(':').filter(Boolean) : [];
  const right = rightRaw !== undefined ? rightRaw.split(':').filter(Boolean) : [];
  const missing = rightRaw !== undefined ? Math.max(0, 8 - left.length - right.length) : 0;
  const full = [...left, ...Array(missing).fill('0'), ...right].slice(0, 8);
  while (full.length < 8) full.push('0');
  return full
    .slice(0, 4)
    .map((h) => h.padStart(4, '0'))
    .join(':');
}

function extractNormalizedIp(req) {
  const xff = req.headers['x-forwarded-for'];
  let chosen = '';
  if (typeof xff === 'string' && xff.trim()) {
    const parts = xff
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    // On Cloud Run, Google Front End appends the real client IP to X-Forwarded-For.
    // Pick the right-most public IP (anti-spoofing), falling back to the right-most IP.
    for (let i = parts.length - 1; i >= 0; i--) {
      const cleaned = parts[i].replace(/^::ffff:/i, '');
      if (!isPrivateIp(cleaned)) {
        chosen = cleaned;
        break;
      }
    }
    if (!chosen && parts.length > 0) {
      chosen = parts[parts.length - 1].replace(/^::ffff:/i, '');
    }
  }
  if (!chosen) {
    chosen = (req.socket?.remoteAddress || '127.0.0.1').replace(/^::ffff:/i, '');
  }
  if (chosen.includes(':')) {
    return `v6:${expandIpv6Prefix64(chosen)}`;
  }
  return `v4:${chosen}`;
}

function getPlayerIdentity(req) {
  const normalized = extractNormalizedIp(req);
  const hash = crypto
    .createHash('sha256')
    .update(`fatfish-pop-pop-ip-v1:${normalized}`)
    .digest('hex')
    .slice(0, 20);
  return {
    playerId: `ip_${hash}`,
    defaultName: `Pop #${hash.slice(0, 4).toUpperCase()}`
  };
}

// --- Input Sanitization & Rate Limiting ---

function clampInt(val, min, max) {
  const n = Math.floor(Number.isFinite(Number(val)) ? Number(val) : min);
  return Math.max(min, Math.min(max, n));
}

function sanitizeNickname(raw) {
  if (typeof raw !== 'string') return '';
  const stripped = raw.replace(/[\x00-\x1f\x7f\u0080-\u009f]+/g, ' ').trim();
  const withoutEmail = stripped.includes('@') ? stripped.split('@')[0] : stripped;
  return withoutEmail.replace(/@/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
}

function sanitizeLocale(raw) {
  return typeof raw === 'string' && VALID_LOCALES.has(raw) ? raw : 'en';
}

function sanitizeCharId(raw) {
  return typeof raw === 'string' && VALID_AI_GIRLS.has(raw) ? raw : 'ai-12';
}

const rateBuckets = new Map();
function allowWrite(playerId, bucketName, maxPerMinute = 30) {
  const now = Date.now();
  const key = `${bucketName}:${playerId}`;
  const list = (rateBuckets.get(key) || []).filter((ts) => now - ts < 60000);
  if (list.length >= maxPerMinute) {
    rateBuckets.set(key, list);
    return false;
  }
  list.push(now);
  rateBuckets.set(key, list);
  if (rateBuckets.size > 4000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.length === 0 || now - v[v.length - 1] >= 60000) {
        rateBuckets.delete(k);
      }
    }
  }
  return true;
}

// --- Firestore REST v1 Client (Cloud Run ADC via Metadata Server) + Local In-Memory Fallback ---

let cachedToken = null;
let cachedTokenExpiresAt = 0;

async function getCloudRunAccessToken() {
  const now = Date.now();
  if (cachedToken && now < cachedTokenExpiresAt) {
    return cachedToken;
  }
  const resp = await fetch(
    'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token',
    { headers: { 'Metadata-Flavor': 'Google' } }
  );
  if (!resp.ok) {
    throw new Error(`Metadata token fetch failed: HTTP ${resp.status}`);
  }
  const json = await resp.json();
  cachedToken = json.access_token;
  cachedTokenExpiresAt = now + Math.max(30, (Number(json.expires_in) || 300) - 60) * 1000;
  return cachedToken;
}

async function firestoreFetch(subPath, options = {}) {
  const token = await getCloudRunAccessToken();
  const resp = await fetch(`${FIRESTORE_DOCS_BASE}${subPath}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  return resp;
}

function decodeInt(field, fallback = 0) {
  if (!field) return fallback;
  if (field.integerValue !== undefined) return Number.parseInt(field.integerValue, 10) || 0;
  if (field.doubleValue !== undefined) return Math.floor(Number(field.doubleValue) || 0);
  return fallback;
}

function decodeTsMs(field) {
  if (!field || !field.timestampValue) return Date.now();
  const parsed = Date.parse(field.timestampValue);
  return Number.isFinite(parsed) ? parsed : Date.now();
}

function decodeLeaderboardDoc(doc) {
  const f = doc.fields || {};
  const id = (doc.name || '').split('/').pop() || '';
  return {
    id,
    ownerId: f.ownerId?.stringValue || id,
    displayName: f.displayName?.stringValue || 'PopPlayer',
    bestScore: clampInt(decodeInt(f.bestScore, 0), 0, 999999),
    highestLevel: clampInt(decodeInt(f.highestLevel, 0), 0, 11),
    ultimateCount: clampInt(decodeInt(f.ultimateCount, 0), 0, 10000),
    bossCharacter: sanitizeCharId(f.bossCharacter?.stringValue),
    gamesPlayed: clampInt(decodeInt(f.gamesPlayed, 0), 0, 100000),
    language: sanitizeLocale(f.language?.stringValue),
    updatedAtMs: decodeTsMs(f.updatedAt)
  };
}

function encodeLeaderboardDoc(entry) {
  return {
    fields: {
      ownerId: { stringValue: entry.ownerId },
      displayName: { stringValue: entry.displayName },
      bestScore: { integerValue: String(entry.bestScore) },
      highestLevel: { integerValue: String(entry.highestLevel) },
      ultimateCount: { integerValue: String(entry.ultimateCount) },
      bossCharacter: { stringValue: entry.bossCharacter },
      gamesPlayed: { integerValue: String(entry.gamesPlayed) },
      language: { stringValue: entry.language },
      updatedAt: { timestampValue: new Date(entry.updatedAtMs).toISOString() }
    }
  };
}

function decodeRunDoc(doc) {
  const f = doc.fields || {};
  const id = (doc.name || '').split('/').pop() || '';
  return {
    id,
    ownerId: f.ownerId?.stringValue || '',
    score: clampInt(decodeInt(f.score, 0), 0, 999999),
    highestLevel: clampInt(decodeInt(f.highestLevel, 0), 0, 11),
    ultimateCount: clampInt(decodeInt(f.ultimateCount, 0), 0, 100),
    bossCharacter: sanitizeCharId(f.bossCharacter?.stringValue),
    maxCombo: clampInt(decodeInt(f.maxCombo, 0), 0, 50),
    merges: clampInt(decodeInt(f.merges, 0), 0, 5000),
    language: sanitizeLocale(f.language?.stringValue),
    createdAtMs: decodeTsMs(f.createdAt)
  };
}

function encodeRunDoc(run) {
  return {
    fields: {
      ownerId: { stringValue: run.ownerId },
      score: { integerValue: String(run.score) },
      highestLevel: { integerValue: String(run.highestLevel) },
      ultimateCount: { integerValue: String(run.ultimateCount) },
      bossCharacter: { stringValue: run.bossCharacter },
      maxCombo: { integerValue: String(run.maxCombo) },
      merges: { integerValue: String(run.merges) },
      language: { stringValue: run.language },
      createdAt: { timestampValue: new Date(run.createdAtMs).toISOString() }
    }
  };
}

// Local dev in-memory store (used only when running outside Cloud Run)
const devLeaderboard = new Map();
const devRuns = [];

async function getLeaderboardDoc(playerId) {
  if (!USE_FIRESTORE_REST) {
    return devLeaderboard.get(playerId) || null;
  }
  const resp = await firestoreFetch(`/pop_pop_leaderboard/${encodeURIComponent(playerId)}`);
  if (resp.status === 404) return null;
  if (!resp.ok) {
    throw new Error(`Firestore getLeaderboardDoc failed: HTTP ${resp.status}`);
  }
  const doc = await resp.json();
  return decodeLeaderboardDoc(doc);
}

async function upsertLeaderboardDoc(entry) {
  if (!USE_FIRESTORE_REST) {
    devLeaderboard.set(entry.ownerId, { ...entry, id: entry.ownerId });
    return { ...entry, id: entry.ownerId };
  }
  const resp = await firestoreFetch(`/pop_pop_leaderboard/${encodeURIComponent(entry.ownerId)}`, {
    method: 'PATCH',
    body: JSON.stringify(encodeLeaderboardDoc(entry))
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Firestore upsertLeaderboardDoc failed: HTTP ${resp.status} ${errText}`);
  }
  const saved = await resp.json();
  return decodeLeaderboardDoc(saved);
}

async function listCollectionDocs(collectionId, pageSize = 200) {
  const resp = await firestoreFetch(`/${encodeURIComponent(collectionId)}?pageSize=${pageSize}`);
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Firestore list ${collectionId} failed: HTTP ${resp.status} ${errText}`);
  }
  const json = await resp.json();
  return Array.isArray(json.documents) ? json.documents : [];
}

const LEADERBOARD_CACHE_TTL_MS = 60_000;
const MANUAL_REFRESH_COOLDOWN_MS = 5_000;

let leaderboardCache = {
  entries: null,
  fetchedAtMs: 0
};
let leaderboardInFlight = null;

function sortLeaderboardEntries(list) {
  return [...list].sort(
    (a, b) => b.bestScore - a.bestScore || b.updatedAtMs - a.updatedAtMs
  );
}

function patchCachedLeaderboardEntry(savedEntry, limitCount = 50) {
  if (!leaderboardCache.entries) return;
  const withoutMe = leaderboardCache.entries.filter((e) => e.ownerId !== savedEntry.ownerId);

  if (savedEntry.bestScore <= 0) {
    leaderboardCache.entries = withoutMe;
    return;
  }

  const wasInCache = withoutMe.length !== leaderboardCache.entries.length;
  if (wasInCache || withoutMe.length < limitCount) {
    leaderboardCache.entries = sortLeaderboardEntries([...withoutMe, savedEntry]).slice(0, limitCount);
    return;
  }

  const lowest = withoutMe[withoutMe.length - 1];
  if (!lowest || savedEntry.bestScore >= lowest.bestScore) {
    leaderboardCache.entries = sortLeaderboardEntries([...withoutMe, savedEntry]).slice(0, limitCount);
  }
}

async function queryTopLeaderboardRaw(limitCount = 50) {
  if (!USE_FIRESTORE_REST) {
    return sortLeaderboardEntries(
      Array.from(devLeaderboard.values()).filter((e) => e.bestScore > 0)
    ).slice(0, limitCount);
  }
  const resp = await firestoreFetch(':runQuery', {
    method: 'POST',
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'pop_pop_leaderboard' }],
        orderBy: [{ field: { fieldPath: 'bestScore' }, direction: 'DESCENDING' }],
        limit: limitCount
      }
    })
  });
  if (resp.ok) {
    const rows = await resp.json();
    return rows
      .filter((r) => r && r.document)
      .map((r) => decodeLeaderboardDoc(r.document))
      .filter((e) => e.bestScore > 0);
  }
  // Fallback to direct document listing + JS sort if an Enterprise index isn't ready
  console.warn(
    `[firestore-fallback] listTopLeaderboard :runQuery failed (HTTP ${resp.status}); scanning up to 200 docs`
  );
  const docs = await listCollectionDocs('pop_pop_leaderboard', 200);
  return sortLeaderboardEntries(
    docs.map(decodeLeaderboardDoc).filter((e) => e.bestScore > 0)
  ).slice(0, limitCount);
}

async function listTopLeaderboard(limitCount = 50, options = {}) {
  const { forceRefresh = false } = options;
  const now = Date.now();
  const ageMs = now - leaderboardCache.fetchedAtMs;

  if (leaderboardCache.entries !== null) {
    const canUseCache = forceRefresh
      ? ageMs < MANUAL_REFRESH_COOLDOWN_MS
      : ageMs < LEADERBOARD_CACHE_TTL_MS;
    if (canUseCache) {
      return { entries: leaderboardCache.entries.slice(0, limitCount), cacheStatus: 'HIT' };
    }
  }

  if (!leaderboardInFlight) {
    leaderboardInFlight = queryTopLeaderboardRaw(limitCount)
      .then((entries) => {
        leaderboardCache = {
          entries,
          fetchedAtMs: Date.now()
        };
        return entries;
      })
      .finally(() => {
        leaderboardInFlight = null;
      });
  }

  const entries = await leaderboardInFlight;
  return {
    entries: entries.slice(0, limitCount),
    cacheStatus: forceRefresh ? 'REFRESH' : 'MISS'
  };
}

async function listPlayerRuns(playerId, limitCount = 50) {
  if (!USE_FIRESTORE_REST) {
    return devRuns
      .filter((r) => r.ownerId === playerId)
      .sort((a, b) => b.createdAtMs - a.createdAtMs)
      .slice(0, limitCount);
  }
  const resp = await firestoreFetch(':runQuery', {
    method: 'POST',
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'pop_pop_runs' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'ownerId' },
            op: 'EQUAL',
            value: { stringValue: playerId }
          }
        },
        limit: limitCount
      }
    })
  });
  if (resp.ok) {
    const rows = await resp.json();
    return rows
      .filter((r) => r && r.document)
      .map((r) => decodeRunDoc(r.document))
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  }
  // Fallback to direct document listing + owner filter
  console.warn(
    `[firestore-fallback] listPlayerRuns :runQuery failed (HTTP ${resp.status}); scanning up to 200 docs`
  );
  const docs = await listCollectionDocs('pop_pop_runs', 200);
  return docs
    .map(decodeRunDoc)
    .filter((r) => r.ownerId === playerId)
    .sort((a, b) => b.createdAtMs - a.createdAtMs)
    .slice(0, limitCount);
}

async function createRunDoc(run) {
  if (!USE_FIRESTORE_REST) {
    const saved = { ...run, id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 7)}` };
    devRuns.unshift(saved);
    return saved;
  }
  const resp = await firestoreFetch('/pop_pop_runs', {
    method: 'POST',
    body: JSON.stringify(encodeRunDoc(run))
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`Firestore createRunDoc failed: HTTP ${resp.status} ${errText}`);
  }
  const saved = await resp.json();
  return decodeRunDoc(saved);
}

function toPublicEntry(entry, myPlayerId) {
  const isMe = entry.ownerId === myPlayerId;
  return {
    id: entry.id,
    displayName: entry.displayName,
    bestScore: entry.bestScore,
    highestLevel: entry.highestLevel,
    ultimateCount: entry.ultimateCount,
    bossCharacter: entry.bossCharacter,
    gamesPlayed: entry.gamesPlayed,
    language: entry.language,
    updatedAtMs: entry.updatedAtMs,
    isMe
  };
}

function toPublicRun(run) {
  return {
    id: run.id,
    score: run.score,
    highestLevel: run.highestLevel,
    ultimateCount: run.ultimateCount,
    bossCharacter: run.bossCharacter,
    maxCombo: run.maxCombo,
    merges: run.merges,
    language: run.language,
    createdAtMs: run.createdAtMs
  };
}

// --- Express App ---

const app = express();
const port = Number.parseInt(process.env.PORT || '8080', 10);
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(express.json({ limit: '8kb' }));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', store: USE_FIRESTORE_REST ? 'firestore' : 'memory' });
});

// --- IP-Keyed Zero-Login Scoreboard & Personal History API ---

app.get('/api/leaderboard', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { playerId } = getPlayerIdentity(req);
    const forceRefresh = req.query.refresh === '1' || req.query.refresh === 'true';
    const { entries, cacheStatus } = await listTopLeaderboard(50, { forceRefresh });
    res.setHeader('X-Leaderboard-Cache', cacheStatus);
    const publicEntries = entries.map((e) => toPublicEntry(e, playerId));
    const rankIdx = publicEntries.findIndex((e) => e.isMe);
    res.json({
      entries: publicEntries,
      myRank: rankIdx >= 0 ? rankIdx + 1 : null
    });
  } catch (err) {
    console.error('GET /api/leaderboard error:', err);
    res.status(500).json({ error: 'failed_to_load_leaderboard' });
  }
});

app.get('/api/me', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { playerId, defaultName } = getPlayerIdentity(req);
    const includeRuns = req.query.includeRuns !== 'false' && req.query.includeRuns !== '0';

    const [profile, runs] = includeRuns
      ? await Promise.all([getLeaderboardDoc(playerId), listPlayerRuns(playerId, 50)])
      : [await getLeaderboardDoc(playerId), null];

    const payload = {
      displayName: profile?.displayName || defaultName,
      defaultName,
      hasCustomName: Boolean(profile && profile.displayName && profile.displayName !== defaultName),
      bestScore: profile?.bestScore || 0,
      highestLevel: profile?.highestLevel || 0,
      ultimateCount: profile?.ultimateCount || 0,
      bossCharacter: profile?.bossCharacter || 'ai-12',
      gamesPlayed: profile?.gamesPlayed || 0,
      runsIncluded: includeRuns
    };
    if (includeRuns && runs) {
      payload.runs = runs.map(toPublicRun);
    }

    res.json(payload);
  } catch (err) {
    console.error('GET /api/me error:', err);
    res.status(500).json({ error: 'failed_to_load_profile' });
  }
});

app.patch('/api/profile', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { playerId } = getPlayerIdentity(req);
    if (!allowWrite(playerId, 'profile', 30)) {
      res.status(429).json({ error: 'rate_limited' });
      return;
    }

    const cleaned = sanitizeNickname(req.body?.displayName);
    if (cleaned.length < 1 || cleaned.length > 24) {
      res.status(400).json({ error: 'invalid_nickname' });
      return;
    }

    const language = sanitizeLocale(req.body?.language);
    const existing = await getLeaderboardDoc(playerId);
    const bossCharacter = req.body?.bossCharacter
      ? sanitizeCharId(req.body.bossCharacter)
      : existing?.bossCharacter || 'ai-12';

    const nextEntry = {
      ownerId: playerId,
      displayName: cleaned,
      bestScore: existing?.bestScore || 0,
      highestLevel: existing?.highestLevel || 0,
      ultimateCount: existing?.ultimateCount || 0,
      bossCharacter,
      gamesPlayed: existing?.gamesPlayed || 0,
      language,
      updatedAtMs: Date.now()
    };

    const saved = await upsertLeaderboardDoc(nextEntry);
    patchCachedLeaderboardEntry(saved);
    res.json({
      ok: true,
      displayName: saved.displayName,
      entry: toPublicEntry(saved, playerId)
    });
  } catch (err) {
    console.error('PATCH /api/profile error:', err);
    res.status(500).json({ error: 'failed_to_update_profile' });
  }
});

app.post('/api/runs', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { playerId, defaultName } = getPlayerIdentity(req);
    if (!allowWrite(playerId, 'runs', 25)) {
      res.status(429).json({ error: 'rate_limited' });
      return;
    }

    const score = clampInt(req.body?.score, 0, 999999);
    const highestLevel = clampInt(req.body?.highestLevel, 0, 11);
    const rawUltimates = clampInt(req.body?.ultimateCount, 0, 100);
    const ultimateCount = highestLevel === 11 ? rawUltimates : 0;
    const bossCharacter = sanitizeCharId(req.body?.bossCharacter);
    const maxCombo = clampInt(req.body?.maxCombo, 0, 50);
    const merges = clampInt(req.body?.merges, 0, 5000);
    const language = sanitizeLocale(req.body?.language);
    const rawRequestedName = sanitizeNickname(req.body?.displayName);
    const requestedName = rawRequestedName && rawRequestedName !== 'PopPlayer' ? rawRequestedName : '';

    const nowMs = Date.now();
    const createdRun = await createRunDoc({
      ownerId: playerId,
      score,
      highestLevel,
      ultimateCount,
      bossCharacter,
      maxCombo,
      merges,
      language,
      createdAtMs: nowMs
    });

    const existing = await getLeaderboardDoc(playerId);
    const prevBest = existing?.bestScore || 0;
    const prevHighest = existing?.highestLevel || 0;
    const prevUltimates = existing?.ultimateCount || 0;
    const prevGames = existing?.gamesPlayed || 0;
    const isNewBest = score > prevBest;
    const nextHighest = Math.max(prevHighest, highestLevel);
    const nextUltimates =
      nextHighest === 11 ? clampInt(prevUltimates + ultimateCount, 0, 10000) : 0;

    // Never let a transient/unloaded client overwrite an existing custom cloud nickname
    const existingCustomName =
      existing?.displayName && existing.displayName !== defaultName ? existing.displayName : '';
    const resolvedName =
      existingCustomName || requestedName || existing?.displayName || defaultName;

    const savedEntry = await upsertLeaderboardDoc({
      ownerId: playerId,
      displayName: resolvedName,
      bestScore: Math.max(prevBest, score),
      highestLevel: nextHighest,
      ultimateCount: nextUltimates,
      bossCharacter,
      gamesPlayed: clampInt(prevGames + 1, 1, 100000),
      language,
      updatedAtMs: nowMs
    });
    patchCachedLeaderboardEntry(savedEntry);

    res.status(201).json({
      saved: true,
      isNewBest,
      displayName: savedEntry.displayName,
      entry: toPublicEntry(savedEntry, playerId),
      run: toPublicRun(createdRun)
    });
  } catch (err) {
    console.error('POST /api/runs error:', err);
    res.status(500).json({ error: 'failed_to_save_run' });
  }
});

// --- FatFish Homepage & Avatar ---

app.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(homeDir, 'index.html'));
});

app.get('/avatar.jpg', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.sendFile(path.join(homeDir, 'avatar.jpg'));
});

// Convenience redirects to /game
app.get(['/pop-pop', '/pop-pop/{*splat}', '/suika'], (_req, res) => {
  res.redirect(302, '/game');
});

// FatFish Pop Pop mini-game static assets & SPA under /game
app.use(
  '/game',
  express.static(distDir, {
    index: 'index.html',
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    }
  })
);

app.get(['/game', '/game/{*splat}'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(distDir, 'index.html'));
});

// Can't Pet Me! mini-game static assets & SPA under /pet/
app.use((req, res, next) => {
  const rawPath = req.originalUrl.split('?')[0];
  if (rawPath === '/pet') {
    const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    res.redirect(302, `/pet/${qs}`);
    return;
  }
  next();
});

app.use(
  '/pet',
  express.static(petDir, {
    index: 'index.html',
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    }
  })
);

app.get(['/pet', '/pet/{*splat}'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(petDir, 'index.html'));
});

// Can't Pet Me! V3 Fusion (EN default, mobile-optimized) static assets & SPA under /pat/
app.use((req, res, next) => {
  const rawPath = req.originalUrl.split('?')[0];
  if (rawPath === '/pat') {
    const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    res.redirect(302, `/pat/${qs}`);
    return;
  }
  next();
});

app.use(
  '/pat',
  express.static(patDir, {
    index: 'index.html',
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (/index-[A-Za-z0-9_-]+\.(?:js|css)$/.test(path.basename(filePath))) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    }
  })
);

app.get(['/pat', '/pat/{*splat}'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(patDir, 'index.html'));
});

// Quickscope Zen vertical mobile portrait mini-game static assets & SPA under /shoot/
app.use((req, res, next) => {
  const rawPath = req.originalUrl.split('?')[0];
  if (rawPath === '/shoot') {
    const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    res.redirect(302, `/shoot/${qs}`);
    return;
  }
  next();
});

app.use(
  '/shoot',
  express.static(shootDir, {
    index: 'index.html',
    maxAge: '7d',
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else if (/index-[A-Za-z0-9_-]+\.(?:js|css)$/.test(path.basename(filePath))) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    }
  })
);

app.get(['/shoot', '/shoot/{*splat}'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(shootDir, 'index.html'));
});

app.get('/{*splat}', (_req, res) => {
  res.redirect(302, '/');
});

app.listen(port, host, () => {
  console.log(
    `FatFish Pop Pop server listening at http://localhost:${port} (store: ${USE_FIRESTORE_REST ? 'firestore' : 'memory'})`
  );
});
