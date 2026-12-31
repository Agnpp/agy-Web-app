var xa = Object.defineProperty;
var Ta = (n, e, t) =>
  e in n
    ? xa(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (n[e] = t);
var f = (n, e, t) => Ta(n, typeof e != "symbol" ? e + "" : e, t);
(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) a(o);
  new MutationObserver((o) => {
    for (const s of o)
      if (s.type === "childList")
        for (const c of s.addedNodes)
          c.tagName === "LINK" && c.rel === "modulepreload" && a(c);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(o) {
    const s = {};
    return (
      o.integrity && (s.integrity = o.integrity),
      o.referrerPolicy && (s.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : o.crossOrigin === "anonymous"
          ? (s.credentials = "omit")
          : (s.credentials = "same-origin"),
      s
    );
  }
  function a(o) {
    if (o.ep) return;
    o.ep = !0;
    const s = t(o);
    fetch(o.href, s);
  }
})();
const Ce = 1280,
  we = 960,
  ee = { cx: 640, cy: 475, rx: 505, ry: 405 },
  it = { cx: 640, cy: 475, rx: 305, ry: 215 },
  $ = ["whale", "sunflower", "seraph", "starcat"];
function w(n) {
  const e = globalThis.__AGY_ASSETS__;
  return (e && e[n]) || n;
}
function bt(n) {
  return {
    idle: w(`./assets/chars/${n}_idle.png`),
    panic: w(`./assets/chars/${n}_panic.png`),
    smug: w(`./assets/chars/${n}_smug.png`),
    tease: w(`./assets/chars/${n}_tease.png`),
    dizzy: w(`./assets/chars/${n}_dizzy.png`),
    bliss: w(`./assets/chars/${n}_bliss.png`),
  };
}
const I = {
    gloveOpen: w("./assets/ui/glove_open.png"),
    glovePat: w("./assets/ui/glove_pat.png"),
    gloveFever: w("./assets/ui/glove_fever.png"),
    heart: w("./assets/ui/vfx_heart.png"),
    feather: w("./assets/ui/vfx_feather.png"),
    bubble: w("./assets/ui/vfx_bubble.png"),
    sunflower: w("./assets/ui/vfx_sunflower.png"),
    star: w("./assets/ui/vfx_star.png"),
    starburst: w("./assets/ui/vfx_starburst.png"),
  },
  N = {
    whale: {
      id: "whale",
      nameZh: "汐汐",
      nameEn: "Xixi",
      titleZh: "蓝鲸女仆",
      titleEn: "Whale Maid",
      mechanicZh: "滑溜水泡滑步",
      mechanicEn: "Slippery Bubble Glide",
      descZh: "像湿漉漉的小蓝鲸一样滑溜，靠近就会踩着泡泡弧线溜走！",
      descEn:
        "Glides away on shimmering bubbles the instant your hand gets close!",
      targetHearts: 30,
      difficulty: 1,
      rankS_Ms: 3e4,
      rankA_Ms: 48e3,
      hasShield: !1,
      hasDecoy: !1,
      arenaAsset: w("./assets/arenas/arena_whale.jpg"),
      charAssets: bt("whale"),
      vfxAsset: I.bubble,
      bgmAsset: w("./assets/audio/bgm_whale.mp3"),
      theme: {
        ink: "#175978",
        accent: "#42C8D6",
        secondary: "#FF8A9E",
        feverTint: "rgba(255, 138, 180, 0.36)",
        cardBg: "#E7FCFD",
        backdropCss:
          "radial-gradient(circle at 50% 48%, #95F7F3 0%, #67CDD1 48%, #348ED3 100%)",
        isDark: !1,
      },
    },
    sunflower: {
      id: "sunflower",
      nameZh: "暖暖",
      nameEn: "Nuannuan",
      titleZh: "向日葵茶会少女",
      titleEn: "Sunflower Tea Girl",
      mechanicZh: "花瓣旋风音爆",
      mechanicEn: "Petal Sonic Dash",
      descZh: "自带暖阳旋风与弹性拉伸冲刺，一眨眼就化作金色音爆环逃跑！",
      descEn: "Launches elastic whirlwind dashes leaving golden sonic rings!",
      targetHearts: 38,
      difficulty: 2,
      rankS_Ms: 38e3,
      rankA_Ms: 58e3,
      hasShield: !1,
      hasDecoy: !1,
      arenaAsset: w("./assets/arenas/arena_sunflower.jpg"),
      charAssets: bt("sunflower"),
      vfxAsset: I.sunflower,
      bgmAsset: w("./assets/audio/bgm_sunflower.mp3"),
      theme: {
        ink: "#7A4216",
        accent: "#FFB830",
        secondary: "#FF7E47",
        feverTint: "rgba(255, 148, 110, 0.36)",
        cardBg: "#FFF5DF",
        backdropCss:
          "radial-gradient(circle at 50% 48%, #FEE7B7 0%, #F7D8A4 48%, #E8A860 100%)",
        isDark: !1,
      },
    },
    seraph: {
      id: "seraph",
      nameZh: "琉璃",
      nameEn: "Liuli",
      titleZh: "圣洁白龙少女",
      titleEn: "Crystal Dragon",
      mechanicZh: "✦ 圣光护盾 + 羽翼瞬移",
      mechanicEn: "✦ One Shield + Halo Blink",
      descZh: "自带圣光结晶护盾与金环瞬移，好不容易追上还会先挡掉一次摸摸！",
      descEn:
        "Blinks through golden halos and blocks your first pat with a crystal shield!",
      targetHearts: 45,
      difficulty: 3,
      rankS_Ms: 46e3,
      rankA_Ms: 7e4,
      hasShield: !0,
      hasDecoy: !1,
      arenaAsset: w("./assets/arenas/arena_seraph.jpg"),
      charAssets: bt("seraph"),
      vfxAsset: I.feather,
      bgmAsset: w("./assets/audio/bgm_seraph.mp3"),
      theme: {
        ink: "#4A3478",
        accent: "#B393F5",
        secondary: "#F5CE62",
        feverTint: "rgba(255, 162, 216, 0.38)",
        cardBg: "#F4EEFF",
        backdropCss:
          "radial-gradient(circle at 50% 48%, #EDE4FB 0%, #D7C2F1 50%, #B29FE6 100%)",
        isDark: !1,
      },
    },
    starcat: {
      id: "starcat",
      nameZh: "星璃",
      nameEn: "Xingli",
      titleZh: "星辰异瞳猫娘",
      titleEn: "Starry Catgirl",
      mechanicZh: "星电残影 + 幻影分身",
      mechanicEn: "Starlight Blink & Decoy",
      descZh:
        "终极防摸大魔王！雷电折线闪现叠加残影，高连击还会放出星光假分身！",
      descEn:
        "Ultimate speedster leaving electric afterimages and holographic star decoys!",
      targetHearts: 52,
      difficulty: 4,
      rankS_Ms: 55e3,
      rankA_Ms: 82e3,
      hasShield: !1,
      hasDecoy: !0,
      arenaAsset: w("./assets/arenas/arena_starcat.jpg"),
      charAssets: bt("starcat"),
      vfxAsset: I.star,
      bgmAsset: w("./assets/audio/bgm_starcat.mp3"),
      theme: {
        ink: "#2B1B5A",
        accent: "#A47CFF",
        secondary: "#FF9FE0",
        feverTint: "rgba(255, 118, 200, 0.42)",
        cardBg: "#EFE9FF",
        backdropCss:
          "radial-gradient(circle at 50% 48%, #8A6FD8 0%, #5B4CB5 48%, #282B7E 100%)",
        isDark: !0,
      },
    },
  };
function ca(n, e, t) {
  const a = n < e ? "portrait" : e < 540 && n > e ? "landscape" : "desktop",
    o = a === "portrait",
    s = o ? 84 : 66,
    c = e - s - (o ? 92 : 20),
    d = Math.max(
      1e-6,
      Math.min((o ? n * 1.07 : n - 24) / Ce, (o ? c * 0.78 : c) / we),
    );
  return {
    vw: n,
    vh: e,
    dpr: t,
    mode: a,
    scale: d,
    ox: (n - Ce * d) / 2,
    oy: s + (c - we * d) / 2,
  };
}
function ka(n, e, t) {
  return { x: (e - n.ox) / n.scale, y: (t - n.oy) / n.scale };
}
function Bt(n, e, t) {
  return { x: n.ox + e * n.scale, y: n.oy + t * n.scale };
}
function Yt({ x: n, y: e }) {
  const { cx: t, cy: a, rx: o, ry: s } = it;
  return Math.hypot((n - t) / o, (e - a) / s);
}
function dt(n) {
  const e = Yt(n);
  if (e <= 1) return n;
  const { cx: t, cy: a } = it;
  return { x: t + (n.x - t) / e, y: a + (n.y - a) / e };
}
function de(n, e) {
  return Math.hypot(n.x - e.x, n.y - e.y);
}
const It = 0.055;
function Ma(n, e) {
  (n.active
    ? ((n.vx += (e.x - n.x) / It), (n.vy += (e.y - n.y) / It))
    : (n.vx = n.vy = 0),
    (n.x = e.x),
    (n.y = e.y));
}
function Aa(n, e) {
  const t = Math.exp(-e / It);
  ((n.vx *= t), (n.vy *= t));
}
const da = "cant_pet_me_save_v1";
let Dt = null,
  Gt = !1;
function ht() {
  return {
    cleared: !1,
    bestTimeMs: null,
    maxCombo: 0,
    stars: 0,
    bestRank: null,
    bestTitleZh: "",
    bestTitleEn: "",
    untouchableBest: 0,
  };
}
function defaultLang() {
  try {
    return typeof navigator != "undefined" &&
      /^zh/i.test(navigator.language || "")
      ? "zh"
      : "en";
  } catch {
    return "en";
  }
}
function ha() {
  return {
    version: 1,
    lang: defaultLang(),
    muted: !1,
    mode: "normal",
    hapticsEnabled: !0,
    lastStage: "whale",
    records: { whale: ht(), sunflower: ht(), seraph: ht(), starcat: ht() },
  };
}
const Ot = { S: 3, A: 2, B: 1 };
function Ca(n) {
  const e = ht();
  if (!n) return e;
  const {
    bestRank: t,
    bestTimeMs: a,
    maxCombo: o,
    bestTitleZh: s,
    bestTitleEn: c,
    untouchableBest: ub,
  } = n;
  if (typeof o == "number" && Number.isSafeInteger(o) && o >= 0) e.maxCombo = o;
  if (typeof ub == "number" && Number.isSafeInteger(ub) && ub >= 0)
    e.untouchableBest = ub;
  return n.cleared !== !0 ||
    typeof a != "number" ||
    !Number.isFinite(a) ||
    a < 0 ||
    (t !== "S" && t !== "A" && t !== "B")
    ? e
    : {
        ...e,
        cleared: !0,
        bestRank: t,
        bestTimeMs: a,
        stars: Ot[t],
        bestTitleZh: typeof s == "string" ? s : "",
        bestTitleEn: typeof c == "string" ? c : "",
      };
}
function wa() {
  let n = Dt;
  try {
    !Gt && globalThis.localStorage && (n = globalThis.localStorage.getItem(da));
  } catch {}
  const e = ha();
  if (!n) return e;
  try {
    const t = JSON.parse(n);
    if (t?.version !== 1) return e;
    (t.lang === "zh" ? (e.lang = "zh") : t.lang === "en" && (e.lang = "en"),
      (e.muted = t.muted === !0),
      (e.mode = t.mode === "untouchable" ? "untouchable" : "normal"),
      (e.hapticsEnabled = t.hapticsEnabled !== !1),
      t.lastStage && $.includes(t.lastStage) && (e.lastStage = t.lastStage));
    for (const a of $) e.records[a] = Ca(t.records?.[a]);
  } catch {
    return e;
  }
  return e;
}
function zt(n) {
  Dt = JSON.stringify(n);
  try {
    (globalThis.localStorage.setItem(da, Dt), (Gt = !1));
  } catch {
    Gt = !0;
  }
  const e = globalThis.__AGY_PERSIST_SAVE__;
  if (typeof e == "function")
    try {
      e(n);
    } catch {}
}
const Ra = {
  S: ["手速快到猫都报警了", "Too Fast for the Pawlice"],
  A: ["摸摸界的卷王", "Certified Pat Overachiever"],
  B: ["手慢，爱不迟到", "Slow Hands, Big Heart"],
};
function Pa(n, e) {
  const { stage: t, maxCombo: a, targetHearts: o } = n,
    s = Math.round(n.elapsedMs),
    c = N[t],
    d = s <= c.rankS_Ms ? "S" : s <= c.rankA_Ms ? "A" : "B",
    [r, u] = Ra[d],
    i = n.save.records[t],
    h = i.bestTimeMs === null || s < i.bestTimeMs,
    l = { ...i, maxCombo: Math.max(i.maxCombo, a) };
  return (
    h &&
      ((l.cleared = !0),
      (l.bestTimeMs = s),
      (l.stars = Ot[d]),
      (l.bestRank = d),
      (l.bestTitleZh = r),
      (l.bestTitleEn = u)),
    (n.save = { ...n.save, records: { ...n.save.records, [t]: l } }),
    zt(n.save),
    {
      stage: t,
      clearTimeMs: s,
      maxCombo: a,
      totalPats: e,
      targetHearts: o,
      rank: d,
      stars: Ot[d],
      titleZh: r,
      titleEn: u,
      isNewRecord: h,
    }
  );
}
const Ht = {
    whale: { stamina: 100, drain: 16, dizzyMs: 2900, dashMs: 190 },
    sunflower: { stamina: 115, drain: 15, dizzyMs: 2750, dashMs: 150 },
    seraph: { stamina: 130, drain: 14.5, dizzyMs: 2850, dashMs: 165 },
    starcat: { stamina: 145, drain: 14, dizzyMs: 2650, dashMs: 140 },
  },
  $t = 160,
  Vt = 178,
  vt = 255,
  Fa = 1350,
  aa = [
    ["差一点点！", "So close!"],
    ["摸不到略略略~", "Can't touch me~"],
    ["手速太慢啦！", "Too slow!"],
    ["嘿嘿躲开啦~", "Hehe, dodged it!"],
  ],
  UNTOUCHABLE_TAUNTS = [
    ["摸不到略略略~ ♪", "Can't touch me~ ♪"],
    ["就差 0.01 毫米哦~", "0.01mm away~"],
    ["手速太慢啦杂鱼~ ♡", "Too slow, silly~ ♡"],
    ["嘿嘿，空气好摸吗？", "Hehe, enjoying the air?"],
    ["再快一点点嘛~ ♪", "Faster, faster~ ♪"],
    ["差点哦~ 可惜没摸到！", "Almost! Nope~"],
    ["来呀来呀抓我呀~ ♡", "Come catch me~ ♡"],
    ["急了急了？好可爱！", "Getting mad? So cute!"],
    ["手指都要点冒烟啦~", "Your fingers are smoking~"],
    ["略略略~ 还是摸不到！", "Blehh~ Still missed!"],
  ],
  CHAR_TAUNTS = {
    whale: [
      ["泡泡比你滑溜多啦~ ♪", "Slipperier than bubbles~ ♪"],
      ["主人手太笨啦嘻嘻~ ♡", "Clumsy hands, Master~ ♡"],
    ],
    sunflower: [
      ["风都追不上我哦~ ♪", "Even the wind misses me~ ♪"],
      ["请喝空气茶吧嘻嘻~ ♡", "Have some air tea, hehe~ ♡"],
    ],
    seraph: [
      ["凡人的手速太慢啦~ ♪", "Mortal hands are too slow~ ♪"],
      ["圣光瞬移，摸不到哟♡", "Holy blink, missed again♡"],
    ],
    starcat: [
      ["喵哈哈~ 残影好玩吗？", "Meowhaha~ Fun decoy?"],
      ["本喵你是永远摸不到的♪", "You'll NEVER pet me~ ♪"],
    ],
  },
  BAIT_LINES = [
    ["好啦好啦…给你摸一下下♡", "Okay fine… one quick pat♡"],
    ["累了…快来摸摸头吧~", "So tired… come pat me~"],
    ["不躲啦，真的给你摸哦♡", "I won't dodge, promise♡"],
    ["乖乖站好啦~ 快来嘛♡", "Standing still~ come here♡"],
  ],
  PSYCH_LINES = [
    ["骗你的！！略略略~ 😈", "PSYCH!! Blehh~ 😈"],
    ["真信了呀？你好可爱哦♡", "You actually fell for it?! ♡"],
    ["哈哈上当啦！摸空气吧♪", "Haha gotcha! Pet the air♪"],
    ["怎么可能给你摸嘛~ 嘻嘻", "As if I'd let you~ hehe!"],
  ],
  SALT_TITLES = [
    { min: 120, zh: "👑 永恒空气之王", en: "👑 Eternal King of Air" },
    { min: 80, zh: "😈 被萌娘玩弄于股掌", en: "😈 Totally Outplayed" },
    { min: 50, zh: "😈 手指冒烟还不放弃", en: "😈 Smoking Fingers Club" },
    { min: 30, zh: "😈 血压缓缓上升中", en: "😈 Blood Pressure Rising" },
    { min: 15, zh: "😈 空气抚摸大师", en: "😈 Certified Air Petter" },
    { min: 5, zh: "😈 摸了个寂寞", en: "😈 Petting Pure Air" },
  ];
function getSaltTitle(count) {
  for (const item of SALT_TITLES) {
    if (count >= item.min) return item;
  }
  return null;
}
const DRAG_TAUNTS = [
    ["按着拖也没用哦~ 略略略♪", "Dragging won't save you~ ♪"],
    ["手指黏在屏幕上了吗嘻嘻♡", "Finger glued to screen? ♡"],
    ["滑这么快屏幕要冒烟啦~ 😈", "Careful, screen's smoking~ 😈"],
    ["划拉空气好玩吗杂鱼~ ♪", "Fun swiping pure air? ♪"],
  ],
  UNTOUCHABLE_BOUNDS = { cx: 640, cy: 475, rx: 350, ry: 255 };
function clampUntouchable(pos) {
  const { cx, cy, rx, ry } = UNTOUCHABLE_BOUNDS,
    e = Math.hypot((pos.x - cx) / rx, (pos.y - cy) / ry);
  return e <= 1
    ? pos
    : { x: cx + (pos.x - cx) / e, y: cy + (pos.y - cy) / e };
}
function getPointerThreats(state) {
  const list = [],
    tr = state.transform,
    now = Date.now(),
    pushPoint = (pt) => {
      list.push({ x: pt.x, y: pt.y });
      if (pt.isTouch && Number.isFinite(pt.screenX) && Number.isFinite(pt.screenY)) {
        const g = ka(tr, pt.screenX - 24, pt.screenY - 62);
        list.push(g);
        list.push({ x: (pt.x + g.x) * 0.5, y: (pt.y + g.y) * 0.5 });
      }
    };
  if (state.pointer && state.pointer.active) {
    pushPoint(state.pointer);
  }
  if (state.activeTouches && state.activeTouches.size > 0) {
    for (const [id, pt] of state.activeTouches.entries()) {
      if (pt.ts && now - pt.ts > 4000) {
        state.activeTouches.delete(id);
        continue;
      }
      pushPoint(pt);
    }
  }
  return list;
}
function minThreatDist(pos, threats) {
  let best = 1 / 0;
  for (let i = 0; i < threats.length; i++) {
    const d = de(pos, threats[i]);
    if (d < best) best = d;
  }
  return best;
}
function segPointDist(p, a, b) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return de(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}
function pickWeightedTop(scored, maxPool = 6) {
  scored.sort((x, y) => y.score - x.score);
  const pool = scored.slice(0, Math.min(maxPool, scored.length));
  if (pool.length <= 1) return pool[0]?.pt ?? null;
  let total = 0;
  const weights = pool.map((_, idx) => {
    const w = Math.pow(0.72, idx);
    total += w;
    return w;
  });
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i].pt;
  }
  return pool[0].pt;
}
function recentPenalty(pt, recent) {
  if (!recent || !recent.length) return 0;
  let pen = 0;
  for (let i = 0; i < recent.length; i++) {
    const d = de(pt, recent[i]);
    if (d < 170) pen += (170 - d) * (i === recent.length - 1 ? 1.8 : 1.1);
  }
  return pen;
}
function randomEllipsePoint(bounds, minR = 0.25, maxR = 0.96) {
  const ang = Math.random() * Math.PI * 2,
    rad = minR + Math.sqrt(Math.random()) * (maxR - minR);
  return {
    x: bounds.cx + bounds.rx * rad * Math.cos(ang),
    y: bounds.cy + bounds.ry * rad * Math.sin(ang),
  };
}
function _a(n, state, t, recent) {
  const e = state.pointer,
    threats = getPointerThreats(state),
    spd = Math.hypot(e.vx, e.vy),
    o = Math.min(0.09, 120 / Math.max(1, spd)),
    pred = threats.length
      ? threats.map((pt) => ({ x: pt.x + o * e.vx, y: pt.y + o * e.vy }))
      : [{ x: e.x + o * e.vx, y: e.y + o * e.vy }],
    candidates = [];
  for (let r = 0; r < 18; r++) {
    const u = Math.random() * Math.PI * 2,
      i = 195 + Math.random() * 210;
    candidates.push(dt({ x: n.x + i * Math.cos(u), y: n.y + i * Math.sin(u) }));
  }
  for (let k = 0; k < 14; k++) {
    candidates.push(dt(randomEllipsePoint(it, 0.2, 0.95)));
  }
  const safe = [],
    fallback = [];
  for (const h of candidates) {
    const l = de(n, h);
    if (l < 150) continue;
    const dNow = threats.length ? minThreatDist(h, threats) : de(h, e),
      dPred = minThreatDist(h, pred),
      y = Math.atan2(h.y - n.y, h.x - n.x),
      turn = t === null ? 0 : (1 - Math.cos(y - t)) * 32,
      jitter = Math.random() * 175,
      score =
        Math.min(dNow, 380) * 0.95 +
        Math.min(dPred, 360) * 0.65 +
        turn +
        (1 - Yt(h)) * 45 -
        recentPenalty(h, recent) +
        jitter;
    const entry = { pt: h, score };
    if (dNow >= 210) safe.push(entry);
    fallback.push(entry);
  }
  return pickWeightedTop(safe.length >= 3 ? safe : fallback, 6) ?? n;
}
function chooseUntouchableTarget(curPos, state, lastAngle, recent) {
  const pointer = state.pointer,
    threats = getPointerThreats(state),
    spd = Math.hypot(pointer.vx, pointer.vy),
    lead = Math.min(0.12, 165 / Math.max(1, spd)),
    predThreats = threats.map((pt) => ({
      x: pt.x + lead * pointer.vx,
      y: pt.y + lead * pointer.vy,
    })),
    candidates = [];
  for (let r = 0; r < 22; r++) {
    candidates.push(clampUntouchable(randomEllipsePoint(UNTOUCHABLE_BOUNDS, 0.28, 0.97)));
  }
  for (let k = 0; k < 14; k++) {
    const ang = (k * Math.PI) / 7 + Math.random() * 0.45,
      rad = 0.72 + Math.random() * 0.26;
    candidates.push(
      clampUntouchable({
        x: UNTOUCHABLE_BOUNDS.cx + UNTOUCHABLE_BOUNDS.rx * rad * Math.cos(ang),
        y: UNTOUCHABLE_BOUNDS.cy + UNTOUCHABLE_BOUNDS.ry * rad * Math.sin(ang),
      }),
    );
  }
  if (threats.length > 0) {
    let tx = 0,
      ty = 0;
    for (const pt of threats) {
      tx += pt.x;
      ty += pt.y;
    }
    tx /= threats.length;
    ty /= threats.length;
    const oppAng = Math.atan2(UNTOUCHABLE_BOUNDS.cy - ty, UNTOUCHABLE_BOUNDS.cx - tx);
    for (const delta of [0, 0.45, -0.45, 0.95, -0.95, 1.35, -1.35]) {
      const jitterAng = delta + (Math.random() - 0.5) * 0.28,
        rad = 0.76 + Math.random() * 0.22;
      candidates.push(
        clampUntouchable({
          x: UNTOUCHABLE_BOUNDS.cx + UNTOUCHABLE_BOUNDS.rx * rad * Math.cos(oppAng + jitterAng),
          y: UNTOUCHABLE_BOUNDS.cy + UNTOUCHABLE_BOUNDS.ry * rad * Math.sin(oppAng + jitterAng),
        }),
      );
    }
  }
  const safe = [],
    fallback = [];
  for (const h of candidates) {
    const distFromCur = de(curPos, h),
      dNow = threats.length ? minThreatDist(h, threats) : de(h, pointer),
      dPred = predThreats.length ? minThreatDist(h, predThreats) : dNow;
    if (distFromCur < 135 && dNow < 320) continue;
    const ang = Math.atan2(h.y - curPos.y, h.x - curPos.x),
      turnBonus = lastAngle === null ? 0 : (1 - Math.cos(ang - lastAngle)) * 38,
      jitter = Math.random() * 195,
      score =
        Math.min(dNow, 420) * 1.15 +
        Math.min(dPred, 400) * 0.75 +
        turnBonus -
        recentPenalty(h, recent) +
        jitter;
    const entry = { pt: h, score, dNow };
    if (dNow >= 305) safe.push(entry);
    fallback.push({ pt: h, score: dNow * 1.9 + dPred * 0.8 + Math.random() * 45 });
  }
  if (safe.length >= 2) {
    return pickWeightedTop(safe, 6) ?? curPos;
  }
  return pickWeightedTop(fallback, 3) ?? curPos;
}
function makeDashMotion(isUntouchable) {
  const kinds = ["arc", "scurve", "zigzag"],
    curveKind = kinds[Math.floor(Math.random() * kinds.length)],
    arcDir = Math.random() < 0.5 ? -1 : 1,
    arcAmp = isUntouchable ? 18 + Math.random() * 44 : 28 + Math.random() * 68,
    speedJitter = 0.84 + Math.random() * 0.32;
  return { curveKind, arcDir, arcAmp, speedJitter };
}
function De(n, e, t, a, o) {
  n.speech = { kind: e, textZh: t, textEn: a, ttlMs: o, maxTtlMs: o };
}
function ce(n, e) {
  return n - e < 1e-7 ? 0 : n - e;
}
class sa {
  constructor(e, t) {
    f(this, "dash", null);
    f(this, "lastAngle", null);
    f(this, "dodges", 0);
    f(this, "cooldown", 0);
    f(this, "tapDodgeCooldown", 0);
    f(this, "quietMs", 0);
    f(this, "comboIdleMs", 0);
    f(this, "expressionMs", 0);
    f(this, "decoyMs", 0);
    f(this, "springVX", 0);
    f(this, "springVY", 0);
    f(this, "rub", 0);
    f(this, "patCooldown", 0);
    f(this, "rushPats", 0);
    f(this, "totalPats", 0);
    f(this, "cycles", 0);
    f(this, "baitMs", 0);
    f(this, "baitReadyDodges", 5);
    f(this, "swipeEmitCooldown", 0);
    f(this, "recentPositions", []);
    f(this, "wanderAngle", Math.random() * Math.PI * 2);
    f(this, "wanderTimerMs", 600 + Math.random() * 900);
    ((this.s = e), (this.events = t));
  }
  rememberPos(pt) {
    this.recentPositions.push({ x: pt.x, y: pt.y });
    if (this.recentPositions.length > 3) this.recentPositions.shift();
  }
  resetRub() {
    this.rub = 0;
  }
  launch(e) {
    const t = this.s,
      a = t.charPos;
    this.rememberPos(a);
    const o = _a(a, t, this.lastAngle, this.recentPositions),
      s = Math.atan2(o.y - a.y, o.x - a.x),
      c =
        t.stage === "starcat" ||
        (t.stage === "seraph" && this.dodges % 2 === 0),
      motion = makeDashMotion(!1);
    ((this.lastAngle = s),
      (this.dash = {
        from: a,
        to: o,
        angle: s,
        blinked: c,
        ageMs: 0,
        fastMs: Math.round(Ht[t.stage].dashMs * motion.speedJitter),
        ...motion,
      }),
      (this.cooldown = 125),
      (this.tapDodgeCooldown = 58),
      (this.quietMs = 0));
    const d = t.charSpring.facing;
    if (
      ((t.charSpring.facing = o.x < a.x ? -1 : o.x > a.x ? 1 : d === 1 ? -1 : 1),
      this.squash(1.38, 0.68),
      t.stage === "sunflower" && ((this.springVX = 12), (this.springVY = -7)),
      (t.phase = e ? "dodge" : "chase"),
      (t.charState = !e
        ? "smug"
        : this.dodges % 4 === 0
          ? "tease"
          : this.dodges % 3 === 0 || Yt(a) > 0.87
            ? "smug"
            : "panic"),
      (this.expressionMs = t.charState === "tease" ? 760 : 450),
      !e)
    ) {
      De(t, "taunt", "又跑掉啦~", "Off I go!", 800);
      return;
    }
    const r = t.combo >= 20 ? 3 : t.combo >= 10 ? 2 : 1,
      teased = t.charState === "tease";
    ((t.comboTier = r),
      this.events.push({
        type: "DODGE_CLASH",
        stage: t.stage,
        combo: t.combo,
        tier: r,
        fromX: a.x,
        fromY: a.y,
        toX: o.x,
        toY: o.y,
        dashAngle: s,
        blinked: c,
        untouchable: !1,
        teased,
      }));
    if (teased) {
      const charLines = CHAR_TAUNTS[t.stage] || UNTOUCHABLE_TAUNTS,
        [tz, te] = charLines[Math.floor(Math.random() * charLines.length)];
      De(t, "tease", tz, te, 980);
    } else {
      const [u, i] = aa[Math.floor(Math.random() * aa.length)];
      De(t, "taunt", u, i, 840);
    }
    t.stamina > 0 &&
      N[t.stage].hasDecoy &&
      t.combo >= 6 &&
      t.combo % 3 === 0 &&
      ((this.decoyMs = Fa),
      (t.decoy = {
        ...a,
        active: !0,
        alpha: 0.55,
        rotRad: t.charSpring.rotRad,
        facing: d,
        tease: !1,
      }),
      this.events.push({ type: "DECOY_SPAWN", ...a }));
  }
  clashUntouchable(fromBait = !1) {
    const e = this.s,
      a = e.charPos;
    this.rememberPos(a);
    const o = chooseUntouchableTarget(a, e, this.lastAngle, this.recentPositions),
      s = Math.atan2(o.y - a.y, o.x - a.x),
      d = e.charSpring.facing,
      threats = getPointerThreats(e),
      motion = makeDashMotion(!0);
    ((e.firstInteractionDone = !0),
      this.dodges++,
      e.untouchableDodges++,
      (this.comboIdleMs = 0),
      e.combo++,
      (e.maxCombo = Math.max(e.maxCombo, e.combo)),
      (e.stamina = e.maxStamina),
      (this.quietMs = 0));
    const rec = e.save.records[e.stage],
      newBest = Math.max(e.untouchableBest, e.untouchableDodges),
      newMaxCombo = Math.max(rec.maxCombo, e.maxCombo);
    if (newBest > e.untouchableBest || newMaxCombo > rec.maxCombo) {
      e.untouchableBest = newBest;
      e.save = {
        ...e.save,
        records: {
          ...e.save.records,
          [e.stage]: {
            ...rec,
            untouchableBest: newBest,
            maxCombo: newMaxCombo,
          },
        },
      };
      zt(e.save);
    }
    const r = e.combo >= 20 ? 3 : e.combo >= 10 ? 2 : 1;
    ((e.comboTier = r),
      (this.lastAngle = s),
      (e.charSpring.facing = o.x < a.x ? -1 : o.x > a.x ? 1 : d === 1 ? -1 : 1),
      this.squash(1.42, 0.66),
      e.stage === "sunflower" && ((this.springVX = 13), (this.springVY = -8)),
      (e.phase = "dodge"));
    // Immediately leap out of the danger zone on frame 0 so finger/glove never visibly overlaps
    const jumpPos = clampUntouchable({
      x: a.x + (o.x - a.x) * 0.78,
      y: a.y + (o.y - a.y) * 0.78,
    });
    e.charPos =
      threats.length && minThreatDist(jumpPos, threats) < 285 ? o : jumpPos;
    if (fromBait) {
      ((e.baitActive = !1),
        (this.baitMs = 0),
        (this.dash = {
          from: e.charPos,
          to: o,
          angle: s,
          blinked: !0,
          ageMs: 0,
          fastMs: Math.round(72 * motion.speedJitter),
          ...motion,
        }),
        (this.cooldown = 140),
        (e.charState = "tease"),
        (this.expressionMs = 1550),
        (e.shakeIntensity = 6.5),
        (this.decoyMs = 1550),
        (e.decoy = {
          ...a,
          active: !0,
          alpha: 0.72,
          rotRad: e.charSpring.rotRad,
          facing: d,
          tease: !0,
        }),
        this.events.push({ type: "DECOY_SPAWN", ...a }),
        this.events.push({
          type: "BAIT_PSYCH",
          stage: e.stage,
          combo: e.combo,
          tier: r,
          fromX: a.x,
          fromY: a.y,
          toX: o.x,
          toY: o.y,
          dashAngle: s,
        }));
      const [pz, pe] =
        PSYCH_LINES[Math.floor(Math.random() * PSYCH_LINES.length)];
      De(e, "tease", pz, pe, 1500);
      return;
    }
    const blinked = !0,
      teased = this.dodges % 5 !== 0,
      isDragging = e.pointer.pressed && Math.hypot(e.pointer.vx, e.pointer.vy) > 180;
    ((this.dash = {
      from: e.charPos,
      to: o,
      angle: s,
      blinked,
      ageMs: 0,
      fastMs: Math.round(76 * motion.speedJitter),
      ...motion,
    }),
      (this.cooldown = 135),
      (e.charState = teased ? "tease" : "smug"),
      (this.expressionMs = 1200),
      this.events.push({
        type: "DODGE_CLASH",
        stage: e.stage,
        combo: e.combo,
        tier: r,
        fromX: a.x,
        fromY: a.y,
        toX: o.x,
        toY: o.y,
        dashAngle: s,
        blinked,
        untouchable: !0,
        teased,
      }));
    const useDragLine = isDragging && Math.random() < 0.55,
      useChar = !useDragLine && Math.random() < 0.32,
      pool = useDragLine
        ? DRAG_TAUNTS
        : useChar
          ? CHAR_TAUNTS[e.stage] || UNTOUCHABLE_TAUNTS
          : UNTOUCHABLE_TAUNTS,
      [tz, te] = pool[Math.floor(Math.random() * pool.length)];
    De(e, "tease", tz, te, 1180);
    if (this.dodges % 4 === 0) {
      ((this.decoyMs = 1300),
        (e.decoy = {
          ...a,
          active: !0,
          alpha: 0.65,
          rotRad: e.charSpring.rotRad,
          facing: d,
          tease: !0,
        }),
        this.events.push({ type: "DECOY_SPAWN", ...a }));
    }
  }
  enforceUntouchableBarrier() {
    const a = this.s;
    if (a.mode !== "untouchable") return;
    const threats = getPointerThreats(a);
    if (!threats.length) return;
    const dist = minThreatDist(a.charPos, threats);
    if (dist >= 275) return;
    if (this.cooldown === 0 || a.baitActive) {
      this.clashUntouchable(a.baitActive);
      return;
    }
    // Hard physical repulsion during cooldown: instant silent warp so finger/glove NEVER overlaps
    const from = a.charPos;
    this.rememberPos(from);
    const safe = chooseUntouchableTarget(from, a, this.lastAngle, this.recentPositions),
      ang = Math.atan2(safe.y - from.y, safe.x - from.x);
    this.dash = null;
    this.lastAngle = ang;
    a.charPos = safe;
    a.phase = "chase";
    a.charState = "tease";
    this.expressionMs = Math.max(this.expressionMs, 950);
    a.charSpring.facing = safe.x < from.x ? -1 : 1;
    this.squash(1.34, 0.72);
    this.events.push({
      type: "DODGE_WARP",
      stage: a.stage,
      fromX: from.x,
      fromY: from.y,
      toX: safe.x,
      toY: safe.y,
      dashAngle: ang,
    });
  }
  clash() {
    const e = this.s;
    if (e.mode === "untouchable") return this.clashUntouchable(e.baitActive);
    ((e.firstInteractionDone = !0),
      this.dodges++,
      (this.comboIdleMs = 0),
      e.combo++,
      (e.maxCombo = Math.max(e.maxCombo, e.combo)),
      (e.stamina = Math.max(0, e.stamina - Ht[e.stage].drain)));
    if (!e.stamina) {
      const r = e.combo >= 20 ? 3 : e.combo >= 10 ? 2 : 1;
      e.comboTier = r;
      this.dizzy();
      return;
    }
    this.launch(!0);
  }
  dizzy() {
    const e = this.s;
    if (e.mode === "untouchable") {
      e.stamina = e.maxStamina;
      return;
    }
    ((this.dash = null),
      (this.decoyMs = 0),
      (e.decoy = null),
      (this.rub = this.patCooldown = this.cooldown = this.tapDodgeCooldown = 0),
      (e.stamina = 0),
      (e.phase = e.charState = "dizzy"),
      (e.dizzyRemainMs = e.dizzyDurationMs),
      (e.charSpring.hopY = 0),
      (e.charVel = { vx: 0, vy: 0 }),
      De(e, "urgent", "摸摸我！", "Pet me!", e.dizzyRemainMs),
      this.events.push({ type: "DIZZY_ENTER", stage: e.stage, ...e.charPos }));
  }
  shatter(e) {
    const t = this.s;
    ((t.shieldActive = !1),
      (t.shieldBreakingMs = 480),
      (t.hitstopMs = 55),
      (t.shakeIntensity = 9),
      (t.dizzyRemainMs = Math.max(1700, t.dizzyRemainMs)));
    const a = t.charPos,
      o =
        de(a, e) > 1e-6
          ? Math.atan2(a.y - e.y, a.x - e.x)
          : Math.atan2(it.cy - a.y, it.cx - a.x);
    ((t.charPrevPos = a),
      (t.charPos = dt({
        x: a.x + 70 * Math.cos(o),
        y: a.y + 70 * Math.sin(o),
      })),
      (t.charVel = { vx: 0, vy: 0 }),
      this.events.push({ type: "SHIELD_SHATTER", ...a }),
      De(t, "shield", "护盾挡住了一次摸摸！", "Shield blocked one pat!", 1050));
  }
  startRush() {
    const e = this.s;
    ((e.dizzyRemainMs = 0),
      (e.phase = e.charState = "bliss"),
      (e.heartRushActive = !0),
      (e.heartRushRemainMs = e.heartRushDurationMs),
      (this.rushPats = 0),
      this.events.push({
        type: "HEART_RUSH_START",
        stage: e.stage,
        ...e.charPos,
      }),
      De(e, "bliss", "呼噜噜...好舒服~", "Purrr....", e.heartRushRemainMs));
  }
  finishRush() {
    const e = this.s;
    ((e.heartRushActive = !1),
      (e.heartRushRemainMs = 0),
      (e.stamina = e.maxStamina),
      this.events.push({ type: "HEART_RUSH_END", stage: e.stage }),
      this.cycles++,
      N[e.stage].hasShield &&
        this.cycles % 2 === 0 &&
        ((e.shieldActive = !0),
        this.events.push({ type: "SHIELD_REGEN", ...e.charPos })),
      this.launch(!1));
  }
  pat(e) {
    const t = this.s;
    if (t.mode === "untouchable") return this.clashUntouchable(t.baitActive);
    ((t.firstInteractionDone = !0),
      (t.pointer.patAnimMs = 140),
      (this.rub = 0));
    const a = t.phase === "dizzy";
    if (a && t.shieldActive) {
      this.shatter(e);
      return;
    }
    (a && this.startRush(),
      (this.patCooldown = 55),
      this.rushPats++,
      this.totalPats++,
      (this.comboIdleMs = 0),
      t.combo++,
      (t.maxCombo = Math.max(t.maxCombo, t.combo)),
      (t.comboTier = t.combo >= 20 ? 3 : t.combo >= 10 ? 2 : 1),
      this.squash(1.22, 0.79));
    const o = t.targetHearts - t.hearts === 1 ? 1 : 2;
    ((t.hearts = Math.min(t.targetHearts, t.hearts + o)),
      this.events.push({
        type: "PAT_LANDED",
        stage: t.stage,
        heartsAdded: o,
        hearts: t.hearts,
        target: t.targetHearts,
        rushPats: this.rushPats,
        ...t.charPos,
        enterRush: a,
      }),
      t.hearts === t.targetHearts
        ? ((t.phase = "clear"),
          (t.modal = "victory"),
          (t.heartRushActive = !1),
          (t.heartRushRemainMs = 0),
          (t.victorySummary = Pa(t, this.totalPats)),
          this.events.push({ type: "STAGE_CLEAR", summary: t.victorySummary }))
        : this.rushPats >= 8 && this.finishRush());
  }
  contact(e, t) {
    const a = this.s,
      o = a.pointer,
      s = de(o, a.charPos),
      c = o.pressed && (e || a.hitstopMs <= 0),
      threats = getPointerThreats(a),
      tDist = threats.length ? minThreatDist(a.charPos, threats) : s,
      segDist = !e && o.pressed ? segPointDist(a.charPos, t, o) : 1 / 0,
      effDist = Math.min(tDist, segDist);
    if (a.mode === "untouchable") {
      if (e && a.decoy && minThreatDist(a.decoy, threats) <= 185) {
        const { x: r, y: u } = a.decoy;
        ((a.decoy = null),
          this.events.push({ type: "DECOY_POP", x: r, y: u }),
          De(a, "tease", "哈哈摸到空气啦~ ♪", "Haha, just air~ ♪", 1100),
          (a.charState = "tease"),
          (this.expressionMs = 1000));
        this.enforceUntouchableBarrier();
        return;
      }
      if (e && effDist <= 305) {
        if (this.cooldown === 0 || a.baitActive || effDist < 275) {
          this.clashUntouchable(a.baitActive);
        }
        this.enforceUntouchableBarrier();
        return;
      }
      if (!this.dash) this.checkProximity(effDist);
      this.enforceUntouchableBarrier();
      return;
    }
    if (a.phase === "dizzy") {
      if (c && effDist <= 228 && (e || de(t, o) > 0)) {
        this.pat(o);
      }
      return;
    }
    if (e && a.decoy && minThreatDist(a.decoy, threats) <= 185) {
      const { x: r, y: u } = a.decoy;
      ((a.decoy = null),
        this.events.push({ type: "DECOY_POP", x: r, y: u }),
        De(a, "tease", "摸到幻影啦~ 略略略♪", "Got the decoy! Blehh~ ♪", 1050),
        a.phase !== "bliss" &&
          ((a.charState = "tease"), (this.expressionMs = 760)));
      return;
    }
    if (a.phase !== "bliss") {
      // Fast direct tap on character in Normal mode: crisp 58ms responsiveness, never feels stuck
      if (e && effDist <= 232) {
        if (this.tapDodgeCooldown === 0) {
          this.clash();
        } else {
          this.squash(1.24, 0.78);
        }
        return;
      }
      // Continuous drag in Normal mode reacts identically to tapping
      if (!e && o.pressed && effDist <= 228 && this.cooldown === 0) {
        this.clash();
        return;
      }
      this.checkProximity(effDist);
      return;
    }
    if (!c) return;
    const d = de(t, o);
    if (effDist > 234) {
      this.rub = 0;
      return;
    }
    if (!e) {
      const enteredFresh = de(t, a.charPos) > 234 && effDist <= 234;
      this.rub += enteredFresh ? 28 : d;
    }
    if (!this.patCooldown && (e || (d > 0 && this.rub >= 20))) {
      this.pat(o);
    } else if (e) {
      this.squash(1.16, 0.85);
    }
  }
  checkProximity(e) {
    const s = this.s,
      t = s.pointer;
    if (s.mode === "untouchable") {
      if (this.dash || this.cooldown > 0) return;
      const radius = s.baitActive
        ? 295
        : t.pressed || Math.hypot(t.vx, t.vy) > 260
          ? 315
          : 285;
      if (e <= radius) {
        this.clashUntouchable(s.baitActive);
      }
      return;
    }
    const a = t.pressed || Math.hypot(t.vx, t.vy) > 360 ? 228 : 196;
    this.cooldown === 0 && e <= a && this.clash();
  }
  squash(e, t) {
    ((this.s.charSpring.scaleX = e),
      (this.s.charSpring.scaleY = t),
      (this.springVX = this.springVY = 0));
  }
  animate(e) {
    const t = this.s,
      a = t.charSpring,
      o = 26,
      s = 2 * 0.52 * o;
    ((this.springVX += (o * o * (1 - a.scaleX) - s * this.springVX) * e),
      (this.springVY += (o * o * (1 - a.scaleY) - s * this.springVY) * e),
      (a.scaleX += this.springVX * e),
      (a.scaleY += this.springVY * e),
      (a.wobblePhase +=
        e * (t.phase === "dizzy" ? 5 : t.charState === "tease" ? 5.6 : 3)));
    if (t.charState === "tease") {
      a.rotRad = Math.sin(a.wobblePhase) * 0.082;
      a.hopY = -Math.abs(Math.sin(a.wobblePhase)) * 11;
    } else if (t.baitActive) {
      a.rotRad = Math.sin(a.wobblePhase * 1.3) * 0.05;
      a.hopY = -Math.abs(Math.sin(a.wobblePhase * 1.3)) * 7;
    } else {
      a.rotRad = Math.sin(a.wobblePhase) * (t.phase === "dizzy" ? 0.14 : 0.025);
      a.hopY = t.phase === "bliss" ? -Math.abs(a.scaleX - 1) * 55 : 0;
    }
  }
  moveDash(e, t) {
    const a = this.s,
      { from: o, to: s, angle: c, blinked: d } = e;
    e.ageMs += t;
    const r = Math.min(1, e.ageMs / (e.fastMs ?? Ht[a.stage].dashMs));
    let u = (1 - (1 + 7 * r) * Math.exp(-7 * r)) / (1 - 8 * Math.exp(-7));
    const i = Math.sin(Math.PI * r),
      dir = e.arcDir ?? a.charSpring.facing,
      amp = e.arcAmp ?? 42,
      kind = e.curveKind ?? "arc";
    let h = 0;
    if (kind === "scurve") {
      h = amp * Math.sin(2 * Math.PI * r) * dir;
    } else if (kind === "zigzag") {
      h = amp * 0.85 * Math.sin(3 * Math.PI * r) * i * dir;
    } else {
      h = amp * Math.sin(Math.PI * u) * dir;
    }
    const clampFn = a.mode === "untouchable" ? clampUntouchable : dt;
    (a.stage === "sunflower"
      ? ((u += 0.1 * Math.sin(2 * Math.PI * r) * i),
        (a.charSpring.rotRad += 0.65 * i * dir),
        (a.charSpring.hopY = -30 * i))
      : (a.charSpring.hopY = -18 * i),
      d &&
        (a.mode === "untouchable"
          ? (u = Math.max(u, 0.45 + 0.55 * r))
          : a.stage === "seraph"
            ? (u = 0.22 * u + (r >= 0.35 ? 0.78 : 0))
            : ((u = 0.45 * u + (r >= 0.2 ? 0.3 : 0) + (r >= 0.55 ? 0.25 : 0)),
              (h = (amp + 14) * Math.sin(4 * Math.PI * r) * i * dir))),
      (a.charPos = clampFn({
        x: o.x + (s.x - o.x) * u - Math.sin(c) * h,
        y: o.y + (s.y - o.y) * u + Math.cos(c) * h,
      })),
      r === 1 && ((a.charPos = s), (a.phase = "chase"), (this.dash = null)));
  }
  wanderStep(e, t, bounds, clampFn, speed) {
    const a = this.s;
    this.wanderTimerMs = ce(this.wanderTimerMs, t);
    if (this.wanderTimerMs === 0) {
      this.wanderAngle += (Math.random() - 0.5) * Math.PI * 1.4;
      this.wanderTimerMs = 550 + Math.random() * 950;
    }
    const edge = Math.hypot(
      (a.charPos.x - bounds.cx) / bounds.rx,
      (a.charPos.y - bounds.cy) / bounds.ry,
    );
    if (edge > 0.78) {
      const inward = Math.atan2(bounds.cy - a.charPos.y, bounds.cx - a.charPos.x);
      this.wanderAngle = inward + (Math.random() - 0.5) * 1.1;
    }
    a.charPos = clampFn({
      x: a.charPos.x + Math.cos(this.wanderAngle) * speed * e,
      y: a.charPos.y + Math.sin(this.wanderAngle) * speed * e,
    });
  }
  chase(e, t) {
    const a = this.s,
      o = a.pointer,
      threats = getPointerThreats(a),
      tDist = threats.length ? minThreatDist(a.charPos, threats) : 1 / 0;
    if (a.mode === "untouchable") {
      ((this.comboIdleMs += t),
        this.comboIdleMs > 3600 + 1e-7 && (a.combo = a.comboTier = 0),
        (a.stamina = a.maxStamina));
      if (a.baitActive) {
        this.baitMs = ce(this.baitMs, t);
        if (tDist <= 295) {
          this.clashUntouchable(!0);
          return;
        }
        if (this.baitMs === 0) {
          a.baitActive = !1;
          a.charState = "tease";
          this.expressionMs = 1050;
          De(
            a,
            "tease",
            "不敢来摸呀？胆小鬼~ ♪",
            "Too shy to try? Chicken~ ♪",
            1050,
          );
        }
        return;
      }
      if (this.dash) {
        this.moveDash(this.dash, t);
      } else {
        if (a.untouchableDodges >= this.baitReadyDodges && tDist > 330) {
          a.baitActive = !0;
          this.baitMs = 2500;
          a.phase = "chase";
          a.charState = "bliss";
          this.expressionMs = 2500;
          this.baitReadyDodges =
            a.untouchableDodges + 5 + Math.floor(Math.random() * 4);
          const [bz, be] =
            BAIT_LINES[Math.floor(Math.random() * BAIT_LINES.length)];
          De(a, "bait", bz, be, 2400);
          this.events.push({ type: "BAIT_START", stage: a.stage, ...a.charPos });
          return;
        }
        if (!this.expressionMs) {
          a.charState = "tease";
        }
        if (tDist < 365 && threats.length) {
          let nearest = threats[0],
            nd = de(a.charPos, nearest);
          for (let k = 1; k < threats.length; k++) {
            const dk = de(a.charPos, threats[k]);
            if (dk < nd) {
              nd = dk;
              nearest = threats[k];
            }
          }
          a.phase = "chase";
          const c = ((365 - nd) * 2.2 * e) / Math.max(1, nd);
          a.charPos = clampUntouchable({
            x: a.charPos.x + (a.charPos.x - nearest.x) * c,
            y: a.charPos.y + (a.charPos.y - nearest.y) * c,
          });
        } else if (a.firstInteractionDone) {
          this.wanderStep(e, t, UNTOUCHABLE_BOUNDS, clampUntouchable, 72);
        }
      }
      if (threats.length) {
        this.checkProximity(minThreatDist(a.charPos, threats));
        this.enforceUntouchableBarrier();
      }
      return;
    }
    if (
      ((this.comboIdleMs += t),
      this.comboIdleMs > 2800 + 1e-7 && (a.combo = a.comboTier = 0),
      (this.quietMs += t),
      tDist < vt && (o.pressed || Math.hypot(o.vx, o.vy) > 220))
    ) {
      if (
        ((a.firstInteractionDone = !0),
        (this.quietMs = 0),
        (a.stamina = Math.max(0, a.stamina - (o.pressed ? 14 : 8) * e)),
        !a.stamina)
      )
        return this.dizzy();
    } else
      this.quietMs > 1200 + 1e-7 &&
        (a.stamina = Math.min(a.maxStamina, a.stamina + 16 * e));
    if (this.dash) this.moveDash(this.dash, t);
    else if (
      (this.expressionMs || (a.charState = tDist < vt ? "panic" : "idle"),
      tDist < vt && threats.length)
    ) {
      let nearest = threats[0],
        nd = de(a.charPos, nearest);
      for (let k = 1; k < threats.length; k++) {
        const dk = de(a.charPos, threats[k]);
        if (dk < nd) {
          nd = dk;
          nearest = threats[k];
        }
      }
      a.phase = "chase";
      const c = ((vt - nd) * e) / Math.max(1, nd);
      a.charPos = dt({
        x: a.charPos.x + (a.charPos.x - nearest.x) * c,
        y: a.charPos.y + (a.charPos.y - nearest.y) * c,
      });
    } else if (a.firstInteractionDone) {
      this.wanderStep(e, t, it, dt, 52);
    }
    if (threats.length) this.checkProximity(minThreatDist(a.charPos, threats));
  }
  step(e) {
    const t = this.s,
      a = e * 1e3;
    ((t.charPrevPos = t.charPos),
      (t.pointer.patAnimMs = ce(t.pointer.patAnimMs, a)),
      (t.shieldBreakingMs = ce(t.shieldBreakingMs, a)),
      (t.shakeIntensity = Math.max(0, t.shakeIntensity - 36 * e)),
      (this.cooldown = ce(this.cooldown, a)),
      (this.tapDodgeCooldown = ce(this.tapDodgeCooldown, a)),
      (this.patCooldown = ce(this.patCooldown, a)),
      (this.expressionMs = ce(this.expressionMs, a)),
      (this.swipeEmitCooldown = ce(this.swipeEmitCooldown, a)),
      Aa(t.pointer, e),
      t.speech &&
        ((t.speech.ttlMs = ce(t.speech.ttlMs, a)),
        t.speech.ttlMs || (t.speech = null)),
      t.decoy &&
        ((this.decoyMs = ce(this.decoyMs, a)),
        (t.decoy.alpha = (t.decoy.tease ? 0.68 : 0.55) * Math.min(1, this.decoyMs / 350)),
        this.decoyMs || (t.decoy = null)));
    const o = t.hitstopMs > 0;
    if (
      ((t.hitstopMs = ce(t.hitstopMs, a)),
      o || this.animate(e),
      t.phase === "dizzy")
    ) {
      if (((t.dizzyRemainMs = ce(t.dizzyRemainMs, a)), !o)) {
        const s = t.charSpring.wobblePhase;
        t.charPos = dt({
          x: t.charPos.x + Math.cos(s) * 21 * e,
          y: t.charPos.y + Math.sin(2 * s) * 15 * e,
        });
      }
      t.dizzyRemainMs
        ? t.speech || De(t, "urgent", "摸摸我！", "Pet me!", t.dizzyRemainMs)
        : ((t.stamina = t.maxStamina * 0.55), this.launch(!1));
    } else
      t.phase === "bliss"
        ? ((t.heartRushRemainMs = ce(t.heartRushRemainMs, a)),
          t.heartRushRemainMs || this.finishRush())
        : o || this.chase(e, a);
    if (t.mode === "untouchable") this.enforceUntouchableBarrier();
    t.charVel = {
      vx: (t.charPos.x - t.charPrevPos.x) / e,
      vy: (t.charPos.y - t.charPrevPos.y) / e,
    };
  }
  setStamina(e) {
    if (!Number.isFinite(e) || this.s.phase === "clear") return;
    if (this.s.mode === "untouchable") {
      this.s.stamina = this.s.maxStamina;
      return;
    }
    ((this.s.stamina = Math.min(this.s.maxStamina, Math.max(0, e))),
      !this.s.stamina &&
        this.s.phase !== "bliss" &&
        this.s.phase !== "dizzy" &&
        this.dizzy());
  }
  forceState(e) {
    const t = this.s;
    if (t.phase !== "clear") {
      if (
        ((this.dash = null),
        (this.cooldown = this.patCooldown = this.rub = 0),
        (t.heartRushActive = !1),
        (t.baitActive = !1),
        (this.baitMs = 0),
        (t.dizzyRemainMs = t.heartRushRemainMs = t.hitstopMs = 0),
        (t.speech = null),
        e === "dizzy")
      )
        return this.dizzy();
      if (e === "bliss") return this.startRush();
      ((t.phase = e === "idle" ? "idle" : "chase"),
        (t.charState = e),
        (this.expressionMs = 1500),
        t.stamina || (t.stamina = t.maxStamina));
    }
  }
  triggerPat() {
    if (this.s.mode === "untouchable") return this.clashUntouchable(this.s.baitActive);
    this.s.phase === "dizzy" || this.s.phase === "bliss"
      ? this.pat(this.s.charPos)
      : !this.cooldown && this.s.phase !== "clear" && this.clash();
  }
}
function Na(n, e) {
  return {
    ...e,
    getState() {
      const t = n.getSnapshot(),
        { transform: a, charPos: o, decoy: s } = t;
      return {
        stage: t.stage,
        mode: t.mode,
        hapticsEnabled: t.hapticsEnabled,
        phase: t.phase,
        charState: t.charState,
        hearts: t.hearts,
        targetHearts: t.targetHearts,
        untouchableDodges: t.untouchableDodges,
        untouchableBest: t.untouchableBest,
        baitActive: t.baitActive,
        speech: t.speech,
        combo: t.combo,
        maxCombo: t.maxCombo,
        stamina: t.stamina,
        maxStamina: t.maxStamina,
        shieldActive: t.shieldActive,
        heartRushActive: t.heartRushActive,
        elapsedMs: t.elapsedMs,
        paused: t.paused,
        muted: t.muted,
        audioUnlocked: t.audioUnlocked,
        lang: t.lang,
        modal: t.modal,
        viewportMode: a.mode,
        charWorld: { ...o },
        charScreen: {
          ...Bt(a, o.x, o.y),
          patRadiusPx: (t.heartRushActive ? Vt : $t) * a.scale,
        },
        decoyScreen: s ? Bt(a, s.x, s.y) : null,
        arenaScreenRect: {
          ox: a.ox,
          oy: a.oy,
          width: Ce * a.scale,
          height: we * a.scale,
          scale: a.scale,
        },
      };
    },
    loadStage: (t) => n.dispatch({ type: "SELECT_STAGE", stage: t }),
    setMode: (t) => n.dispatch({ type: "SET_MODE", mode: t }),
    restart: () => n.dispatch({ type: "RETRY_STAGE" }),
    simulatePointer(t, a, o = "move") {
      n.dispatch({
        type: "POINTER_INPUT",
        clientX: t,
        clientY: a,
        kind: o,
        isTouch: !1,
      });
    },
  };
}
const wt = 120,
  na = 8;
function ia(n, e) {
  const t = n.lastStage,
    a = N[t],
    o = Ht[t],
    s = { x: it.cx, y: it.cy },
    c = e?.transform ?? ca(Ce, we, 1),
    d = Bt(c, s.x, s.y),
    mode = n.mode === "untouchable" ? "untouchable" : "normal";
  return {
    stage: t,
    mode,
    hapticsEnabled: n.hapticsEnabled !== !1,
    phase: "idle",
    charState: mode === "untouchable" ? "tease" : "idle",
    lang: n.lang,
    muted: n.muted,
    save: n,
    paused: !1,
    modal: "none",
    audioUnlocked: e?.audioUnlocked ?? !1,
    loadingProgress: e?.loadingProgress ?? 0,
    transform: c,
    hearts: 0,
    targetHearts: a.targetHearts,
    untouchableDodges: 0,
    untouchableBest: n.records[t]?.untouchableBest ?? 0,
    baitActive: !1,
    combo: 0,
    maxCombo: 0,
    comboTier: 0,
    stamina: o.stamina,
    maxStamina: o.stamina,
    shieldActive: mode === "untouchable" ? !1 : a.hasShield,
    shieldBreakingMs: 0,
    heartRushActive: !1,
    heartRushRemainMs: 0,
    heartRushDurationMs: 2500,
    dizzyRemainMs: 0,
    dizzyDurationMs: o.dizzyMs,
    elapsedMs: 0,
    firstInteractionDone: !1,
    hitstopMs: 0,
    shakeIntensity: 0,
    charPos: s,
    charPrevPos: s,
    charVel: { vx: 0, vy: 0 },
    charSpring: {
      scaleX: 1,
      scaleY: 1,
      rotRad: 0,
      facing: 1,
      hopY: 0,
      wobblePhase: 0,
    },
    decoy: null,
    speech: null,
    victorySummary: null,
    activeTouches: new Map(),
    pointer: {
      ...s,
      screenX: d.x,
      screenY: d.y,
      active: !1,
      pressed: !1,
      isTouch: !1,
      vx: 0,
      vy: 0,
      patAnimMs: 0,
    },
  };
}
function La() {
  let n = ia(wa());
  const e = [{ type: "STAGE_START", stage: n.stage }];
  let t = new sa(n, e),
    a = 0,
    o = 0;
  function s() {
    return n.paused || n.modal !== "none" || n.phase === "clear";
  }
  function c(l, y = n.save) {
    $.includes(l) &&
      ((n = ia({ ...y, lastStage: l }, n)),
      (t = new sa(n, e)),
      (a = o = 0),
      e.push({ type: "STAGE_START", stage: l }),
      zt(n.save));
  }
  function d() {
    (n.activeTouches.clear(),
      (n.pointer.active = n.pointer.pressed = !1),
      (n.pointer.vx = n.pointer.vy = n.pointer.patAnimMs = 0),
      t.resetRub());
  }
  function r(l) {
    if (s()) return;
    const pid = l.pointerId ?? 0;
    if (l.kind === "leave") {
      if (l.isTouch && n.activeTouches.size > 1) {
        n.activeTouches.delete(pid);
        return;
      }
      return d();
    }
    if (!Number.isFinite(l.clientX) || !Number.isFinite(l.clientY)) return;
    const y = n.pointer,
      S = { x: y.x, y: y.y },
      M = ka(n.transform, l.clientX, l.clientY);
    if (l.kind === "up") {
      n.activeTouches.delete(pid);
      const nowUp = Date.now();
      for (const [id, pt] of n.activeTouches.entries()) {
        if (pt.ts && nowUp - pt.ts > 4000) n.activeTouches.delete(id);
      }
      if (n.activeTouches.size > 0) {
        const rem = n.activeTouches.values().next().value;
        ((y.screenX = rem.screenX),
          (y.screenY = rem.screenY),
          (y.isTouch = rem.isTouch),
          (y.x = rem.x),
          (y.y = rem.y),
          (y.active = !0),
          (y.pressed = !0));
        return;
      }
      ((y.screenX = l.clientX),
        (y.screenY = l.clientY),
        (y.isTouch = l.isTouch),
        Ma(y, M),
        (y.pressed = !1),
        t.resetRub(),
        l.isTouch && (y.active = !1));
      return;
    }
    if (l.kind === "down" || y.pressed || n.activeTouches.has(pid)) {
      n.activeTouches.set(pid, {
        x: M.x,
        y: M.y,
        screenX: l.clientX,
        screenY: l.clientY,
        isTouch: l.isTouch,
        ts: Date.now(),
      });
    }
    ((y.screenX = l.clientX),
      (y.screenY = l.clientY),
      (y.isTouch = l.isTouch),
      Ma(y, M),
      (y.active = !0));
    const distBefore = de(M, n.charPos),
      patsBefore = t.totalPats;
    if (l.kind === "down") {
      ((y.pressed = !0), (y.patAnimMs = 140), t.resetRub());
    }
    t.contact(l.kind === "down", S);
    if (l.kind === "down" && t.totalPats === patsBefore) {
      e.push({
        type: "TOUCH_TAP",
        near: distBefore <= 265,
        untouchable: n.mode === "untouchable",
        x: M.x,
        y: M.y,
      });
    } else if (l.kind === "move" && y.pressed && t.swipeEmitCooldown === 0) {
      const spd = Math.hypot(y.vx, y.vy);
      if (spd > 520) {
        t.swipeEmitCooldown = 140;
        e.push({
          type: "TOUCH_SWIPE",
          speedRatio: Math.min(1, spd / 1400),
        });
      }
    }
  }
  function u(l) {
    switch (l.type) {
      case "RESIZE":
        ((n.transform = ca(l.vw, l.vh, l.dpr)), d());
        return;
      case "SET_LOADING_PROGRESS":
        n.loadingProgress = Math.max(0, Math.min(1, l.progress));
        return;
      case "SET_AUDIO_UNLOCKED":
        n.audioUnlocked = l.unlocked;
        return;
      case "POINTER_INPUT":
        return r(l);
      case "SELECT_STAGE":
        return c(l.stage);
      case "RETRY_STAGE":
        return c(n.stage);
      case "NEXT_STAGE":
        return c($[($.indexOf(n.stage) + 1) % $.length]);
      case "SET_MODE":
      case "TOGGLE_MODE": {
        const nextMode =
          l.type === "SET_MODE"
            ? l.mode === "untouchable"
              ? "untouchable"
              : "normal"
            : n.mode === "untouchable"
              ? "normal"
              : "untouchable";
        if (nextMode !== n.mode) {
          c(n.stage, { ...n.save, mode: nextMode });
          e.push({ type: "UI_CLICK", kind: "mode" });
        }
        return;
      }
      case "TOGGLE_BOOK":
        if (n.phase === "clear") return;
        n.modal =
          (l.open ?? n.modal !== "book") ? "book" : n.paused ? "pause" : "none";
        break;
      case "TOGGLE_PAUSE":
        if (n.phase === "clear") return;
        ((n.paused = l.paused ?? !n.paused),
          (n.modal = n.paused ? "pause" : "none"));
        break;
      case "TOGGLE_HAPTICS":
        ((n.hapticsEnabled = !n.hapticsEnabled),
          (n.save = { ...n.save, hapticsEnabled: n.hapticsEnabled }),
          zt(n.save),
          e.push({ type: "UI_CLICK", kind: "button" }));
        return;
      case "TOGGLE_MUTE":
      case "TOGGLE_LANG":
        (l.type === "TOGGLE_MUTE"
          ? (n.muted = !n.muted)
          : (n.lang = n.lang === "zh" ? "en" : "zh"),
          (n.save = { ...n.save, muted: n.muted, lang: n.lang }),
          zt(n.save),
          e.push({
            type: "UI_CLICK",
            kind: l.type === "TOGGLE_LANG" ? "lang" : "button",
          }));
        return;
    }
    (d(), e.push({ type: "UI_CLICK", kind: "modal" }));
  }
  function i() {
    return {
      ...n,
      charSpring: { ...n.charSpring },
      pointer: { ...n.pointer },
      speech: n.speech && { ...n.speech },
      decoy: n.decoy && { ...n.decoy },
    };
  }
  const h = {
    getSnapshot: i,
    dispatch: u,
    tick(l) {
      if (!s() && Number.isFinite(l) && l > 0) {
        a += Math.min(na, l * wt);
        const y = Math.min(na, Math.floor(a + 1e-9));
        a = Math.max(0, a - y);
        for (let S = 0; S < y && !s(); S++)
          (n.firstInteractionDone && (n.elapsedMs = (++o * 1e3) / wt),
            t.step(1 / wt));
      }
      return i();
    },
    drainEvents: () => e.splice(0),
    attachDebug(l) {
      l.__GAME_DEBUG__ = Na(h, {
        forceState: (y) => t.forceState(y),
        setStamina: (y) => t.setStamina(y),
        triggerPat: () => {
          s() || t.triggerPat();
        },
        resetSave: () => c("whale", ha()),
      });
    },
  };
  return h;
}
function ua(n) {
  const e = N[n];
  return [e.arenaAsset, ...Object.values(e.charAssets)];
}
const ma = [...ua("whale"), ...Object.values(I)],
  fa = $.filter((n) => n !== "whale").map(ua),
  Rt = ma.length + fa.flat().length;
function Ge(n, e) {
  const t = document.createElement("canvas");
  return ((t.width = n), (t.height = e), t.getContext("2d"));
}
function Pt(n, e, t) {
  const a = Ge(320, 320);
  (a.drawImage(n, 0, 0, 320, 320),
    (a.globalCompositeOperation = "source-atop"));
  const o = a.createLinearGradient(0, 0, 120, 320);
  return (
    o.addColorStop(0, e),
    o.addColorStop(0.65, t),
    o.addColorStop(1, "#ffea93"),
    (a.fillStyle = o),
    (a.globalAlpha = 0.78),
    a.fillRect(0, 0, 320, 320),
    a.canvas
  );
}
class Ba {
  constructor() {
    f(this, "images", new Map());
    f(this, "tinted", new Map());
    f(this, "listeners", new Set());
    f(this, "pending");
    f(this, "loaded", 0);
    f(this, "disposed", !1);
  }
  preload(e) {
    return (
      e &&
        !this.disposed &&
        (e(this.loaded / Rt), this.loaded < Rt && this.listeners.add(e)),
      this.pending ?? (this.pending = this.loadAll())
    );
  }
  async loadAll() {
    await Promise.all(ma.map((e) => this.load(e, !0)));
    for (const e of fa) {
      if (this.disposed) break;
      await Promise.all(e.map((t) => this.load(t, !1)));
    }
    this.listeners.clear();
  }
  async load(e, t) {
    const a = new Image();
    ((a.decoding = "async"), (a.fetchPriority = t ? "high" : "low"));
    try {
      if (
        (await new Promise((o, s) => {
          ((a.onload = () => o()), (a.onerror = s), (a.src = e));
        }),
        await a.decode?.(),
        this.disposed)
      )
        return;
      (this.images.set(e, a),
        e === I.heart
          ? this.tinted.set(e, Pt(a, "#fffac0", "#ffad1f"))
          : e.includes("_tease.png")
            ? this.tinted.set(e, Pt(a, "#ffd1fa", "#a855f7"))
            : e.includes("/chars/starcat_")
              ? this.tinted.set(e, Pt(a, "#9ffaff", "#ab67ff"))
              : e.includes("/chars/sunflower_") &&
                this.tinted.set(e, Pt(a, "#fff9ac", "#ff903a")));
    } catch (o) {
      console.warn("[vfx] Unable to load", e, o);
    } finally {
      ((a.onload = a.onerror = null), this.loaded++);
      for (const o of this.listeners) o(this.loaded / Rt);
    }
  }
  dispose() {
    ((this.disposed = !0),
      this.listeners.clear(),
      this.images.clear(),
      this.tinted.clear());
  }
}
const oa = ["#ff98c0", "#ffe178", "#9affe5", "#cc9bff", "#ffab73", "#7adaff"],
  ge = "#ffdc69",
  tt = "#96faff",
  Q = Math.PI * 2,
  Ia = {
    whale: "bubble",
    sunflower: "petal",
    seraph: "feather",
    starcat: "star",
  };
class ft {
  constructor() {
    f(this, "age", 0);
    f(this, "life", 0);
    f(this, "x", 0);
    f(this, "y", 0);
  }
  get visible() {
    return this.age >= 0 && this.age < this.life;
  }
}
class ct {
  constructor(e, t) {
    f(this, "items");
    f(this, "next", 0);
    this.items = Array.from({ length: e }, () => new t());
  }
  spawn(e, t, a, o = 0) {
    const s = this.items[this.next];
    return (
      (this.next = (this.next + 1) % this.items.length),
      (s.x = e),
      (s.y = t),
      (s.age = -o),
      (s.life = a),
      s
    );
  }
  tick(e) {
    for (let t = 0; t < this.items.length; t++) {
      const a = this.items[t];
      a.age < a.life && (a.age += e);
    }
  }
  clear() {
    this.next = 0;
    for (let e = 0; e < this.items.length; e++)
      this.items[e].age = this.items[e].life;
  }
}
class Da extends ft {
  constructor() {
    super(...arguments);
    f(this, "kind", "spark");
    f(this, "vx", 0);
    f(this, "vy", 0);
    f(this, "gravity", 0);
    f(this, "size", 0);
    f(this, "angle", 0);
    f(this, "spin", 0);
    f(this, "color", "");
  }
}
class Ga extends ft {
  constructor() {
    super(...arguments);
    f(this, "kind", "water");
    f(this, "angle", 0);
    f(this, "radius", 0);
  }
}
class Oa extends ft {
  constructor() {
    super(...arguments);
    f(this, "path", "");
    f(this, "opacity", 0);
    f(this, "sx", 1);
    f(this, "sy", 1);
    f(this, "rotation", 0);
  }
}
class za extends ft {
  constructor() {
    super(...arguments);
    f(this, "rosy", !1);
  }
}
const xt = 32;
class Ha extends ft {
  constructor() {
    super(...arguments);
    f(this, "offsets", new Float32Array(xt + 1));
    f(this, "length", 0);
    f(this, "angle", 0);
    f(this, "frame", -1);
  }
  displace(t, a, o) {
    if (a - t <= 1) return;
    const s = (t + a) >> 1;
    ((this.offsets[s] =
      (this.offsets[t] + this.offsets[a]) / 2 + (Math.random() * 2 - 1) * o),
      this.displace(t, s, o * 0.57),
      this.displace(s, a, o * 0.57));
  }
}
function nt(n, e, t, a, o) {
  (n.beginPath(),
    n.moveTo(e, t - a),
    n.quadraticCurveTo(e + a * 0.1, t, e + a * 0.83, t),
    n.quadraticCurveTo(e + a * 0.1, t, e, t + a),
    n.quadraticCurveTo(e - a * 0.1, t, e - a * 0.83, t),
    n.quadraticCurveTo(e - a * 0.1, t, e, t - a),
    (n.fillStyle = o),
    n.fill(),
    (n.fillStyle = "#fff"),
    n.fillRect(e - a * 0.12, t - a * 0.17, a * 0.24, a * 0.34));
}
function ut(n, e) {
  const t = e * 0.8660254;
  (n.beginPath(),
    n.moveTo(e, 0),
    n.lineTo(e / 2, t),
    n.lineTo(-e / 2, t),
    n.lineTo(-e, 0),
    n.lineTo(-e / 2, -t),
    n.lineTo(e / 2, -t),
    n.closePath());
}
function pa(n, e) {
  (n.beginPath(),
    n.moveTo(0, -e),
    n.bezierCurveTo(-e * 2, e * 1.55, e * 2, e * 1.55, 0, -e),
    (n.fillStyle = "#54c9ff"),
    n.fill(),
    (n.strokeStyle = "#eaffff"),
    (n.lineWidth = e * 0.12),
    n.stroke(),
    n.beginPath(),
    n.ellipse(-0.22 * e, e * 0.24, 0.1 * e, 0.22 * e, 0.3, 0, Q),
    (n.fillStyle = "#fff"),
    n.fill());
}
function ra(n) {
  const e = Ge(1024, 1024);
  e.translate(512, 512);
  const t = e.createRadialGradient(0, 0, 0, 0, 0, 512);
  (t.addColorStop(0, "#fff"),
    t.addColorStop(0.4, n ? "#ff93bfba" : "#fff49fb0"),
    t.addColorStop(1, "#ffdb8000"),
    (e.fillStyle = t));
  for (let a = 0; a < 24; a++) {
    const o = a % 2 ? 19 : 44;
    (e.beginPath(),
      e.moveTo(0, 0),
      e.lineTo(512, -o),
      e.lineTo(512, o),
      e.fill(),
      e.rotate(Q / 24));
  }
  return (e.fillRect(-512, -512, 1024, 1024), e.canvas);
}
class $a {
  constructor(e) {
    f(this, "particles", new ct(220, Da));
    f(this, "rings", new ct(24, Ga));
    f(this, "ghosts", new ct(16, Oa));
    f(this, "bolts", new ct(12, Ha));
    f(this, "flashes", new ct(6, za));
    f(this, "beams", ra(!1));
    f(this, "bloom", ra(!0));
    this.assets = e;
  }
  clear() {
    (this.particles.clear(),
      this.rings.clear(),
      this.ghosts.clear(),
      this.bolts.clear(),
      this.flashes.clear());
  }
  tick(e) {
    (this.particles.tick(e),
      this.rings.tick(e),
      this.ghosts.tick(e),
      this.bolts.tick(e),
      this.flashes.tick(e));
  }
  emit(e, t, a, o, s, c, d, r, u = ge, i = 0) {
    const h = this.particles.spawn(t, a, s, i);
    return (
      (h.kind = e),
      (h.vx = c),
      (h.vy = d),
      (h.size = o),
      (h.gravity = r),
      (h.angle = Math.random() - 0.5),
      (h.spin = (Math.random() - 0.5) * 5),
      (h.color = u),
      h
    );
  }
  burst(e, t, a, o, s, c, d, r = ge) {
    for (let u = 0; u < o; u++) {
      const i = ((u + Math.random() * 0.75) * Q) / o,
        h = c * (0.55 + Math.random() * 0.6),
        l = this.emit(
          e,
          t,
          a,
          s * (0.65 + Math.random() * 0.6),
          0.45 + Math.random() * 0.42,
          Math.cos(i) * h,
          Math.sin(i) * h - c * 0.18,
          d,
          r,
        );
      (e === "shard" &&
        ((l.x += 210 * Math.cos(i)),
        (l.y += 210 * Math.sin(i)),
        (l.angle = i),
        (l.spin *= 4),
        (l.color = u % 2 ? tt : "#c6a9ff")),
        e === "spark" && u % 3 === 0 && (l.color = "#fff"));
    }
  }
  ring(e, t, a, o, s, c = 0, d = 0) {
    const r = this.rings.spawn(t, a, s, d);
    ((r.kind = e), (r.radius = o), (r.angle = c));
  }
  tap(e, t) {
    this.ring("tap", e, t, 43, 0.38);
  }
  ghost(e, t, a, o) {
    const s = this.ghosts.spawn(t, a, 0.32),
      c = e.charSpring;
    ((s.path = N[e.stage].charAssets[e.charState]),
      (s.opacity = o),
      (s.sx = c.scaleX * c.facing),
      (s.sy = c.scaleY),
      (s.rotation = c.rotRad));
  }
  dodge(e, t) {
    const { fromX: a, fromY: o, toX: s, toY: c, dashAngle: d, stage: r } = e,
      u = s - a,
      i = c - o;
    (this.emit("starburst", a, o, 91, 0.23, 0, 0, 0),
      this.burst("spark", a, o, 5 + e.tier * 2, 21, 285, 160));
    const h = Math.min(10, Math.floor(Math.hypot(u, i) / 45));
    for (let l = 1; l <= h; l++) {
      const y = l / (h + 1),
        S = l % 2 ? -1 : 1,
        M = r === "whale" ? -76 : 73;
      this.emit(
        Ia[r],
        a + u * y,
        o + i * y + S * 26,
        17 + Math.random() * 15,
        0.55,
        -56 * Math.cos(d),
        M + S * 39,
        0,
        ge,
        e.blinked ? 0 : y * 0.12,
      );
    }
    if (r === "starcat" || r === "sunflower" || e.untouchable)
      for (let l = 0; l < 4; l++)
        this.ghost(t, a + (u * l) / 5, o + (i * l) / 5, 0.32 + l * 0.085);
    switch (r) {
      case "whale":
        (this.ring("water", a, o + 66, 152, 0.57),
          this.ring("water", a, o + 66, 113, 0.5, 0, 0.09),
          this.burst("bubble", a, o, 7, 48, 245, -130),
          this.burst("drop", a, o, 8, 26, 350, 790));
        break;
      case "sunflower":
        for (let l = 0; l < 3; l++)
          this.ring(
            "sonic",
            a + u * l * 0.27,
            o + i * l * 0.27,
            150 - 16 * l,
            0.42,
            d,
            l * 0.046,
          );
        (this.burst("sunflower", a, o, 3, 49, 250, 220),
          this.burst("petal", a, o, 12, 31, 370, 460));
        break;
      case "seraph":
        (this.ring("portal", a, o, 173, 0.63, d),
          e.blinked &&
            (this.ring("portal", s, c, 166, 0.56, d, 0.035),
            (this.flashes.spawn(s, c, 0.54).rosy = !1)),
          this.burst("feather", a, o, 8, 54, 310, 285));
        break;
      case "starcat":
        if (e.blinked) {
          const l = this.bolts.spawn(a, o, 0.27);
          ((l.length = Math.hypot(u, i)),
            (l.angle = Math.atan2(i, u)),
            (l.frame = -1));
        }
        (this.ring("decoy", a, o, 122, 0.38),
          this.burst("star", a, o, 7, 45, 330, 280),
          this.burst("spark", s, c, 8, 22, 310, 60, tt));
        break;
    }
  }
  onEvent(e, t) {
    switch (e.type) {
      case "STAGE_START":
        this.clear();
        break;
      case "DODGE_CLASH":
        this.dodge(e, t);
        break;
      case "DODGE_WARP":
        (this.ghost(t, e.fromX, e.fromY, 0.45),
          this.ring("decoy", e.fromX, e.fromY, 130, 0.36),
          this.burst("spark", e.fromX, e.fromY, 6, 20, 260, 100, "#f472b6"));
        break;
      case "BAIT_START":
        (this.ring("portal", e.x, e.y, 148, 0.55),
          this.burst("spark", e.x, e.y, 8, 22, 220, 40, "#fde047"));
        break;
      case "BAIT_PSYCH":
        (this.dodge({ ...e, blinked: !0, untouchable: !0 }, t),
          this.ring("decoy", e.fromX, e.fromY, 195, 0.52),
          this.burst("spark", e.toX, e.toY, 12, 26, 340, 120, "#f472b6"));
        break;
      case "DECOY_SPAWN":
      case "DECOY_POP":
        (this.ring("decoy", e.x, e.y, 171, 0.47),
          this.emit("starburst", e.x, e.y, 110, 0.27, 0, 0, 0),
          this.burst("spark", e.x, e.y, 12, 28, 375, 160, "#c895ff"),
          this.burst("spark", e.x, e.y, 8, 25, 245, 95),
          this.burst(
            "star",
            e.x,
            e.y,
            e.type === "DECOY_POP" ? 8 : 4,
            37,
            325,
            250,
          ));
        break;
      case "DIZZY_ENTER":
        (this.ring("dizzy", e.x, e.y + 78, 169, 0.56),
          this.burst("puff", e.x, e.y + 34, 9, 49, 249, -68));
        break;
      case "SHIELD_SHATTER":
        (this.ring("hex", e.x, e.y, 225, 0.28),
          this.ring("decoy", e.x, e.y, 260, 0.48),
          this.burst("shard", e.x, e.y, 18, 48, 375, 665));
        break;
      case "SHIELD_REGEN":
        this.ring("hex", e.x, e.y, 164, 0.53);
        for (let a = 0; a < 18; a++) {
          const o = Math.cos((a * Q) / 18) * 235,
            s = Math.sin((a * Q) / 18) * 235;
          this.emit(
            "spark",
            e.x + o,
            e.y + s,
            32,
            0.5,
            -2 * o,
            -2 * s,
            0,
            a % 2 ? ge : tt,
          );
        }
        break;
      case "PAT_LANDED":
        for (let a = 0; a < 7; a++) {
          const o = ((65 + (a * 50) / 6) * Math.PI) / 180,
            s = 375 + Math.random() * 245,
            c = this.emit(
              "heart",
              e.x,
              e.y - 20,
              35 + Math.random() * 23,
              1.02,
              Math.cos(o) * s,
              -Math.sin(o) * s,
              621,
              ge,
              a * 0.014,
            );
          c.spin *= 0.35;
        }
        (this.ring("pat", e.x, e.y, 165, 0.47),
          this.burst("spark", e.x, e.y, 9, 24, 290, 100, "#ff89b4"));
        break;
      case "HEART_RUSH_START":
        ((this.flashes.spawn(e.x, e.y, 0.81).rosy = !0),
          this.burst("heart", e.x, e.y, 16, 55, 477, 230));
        break;
      case "STAGE_CLEAR":
        for (let a = 0; a < 45; a++) {
          const o = this.emit(
            "confetti",
            a % 2 ? 170 : 1110,
            800,
            18 + Math.random() * 17,
            2.25,
            (a % 2 ? 1 : -1) * (100 + Math.random() * 545),
            -660 - Math.random() * 570,
            1060,
            oa[a % oa.length],
            Math.random() * 0.24,
          );
          o.spin *= 5;
        }
        for (let a = 0; a < 19; a++)
          this.emit(
            "goldHeart",
            108 + Math.random() * 1064,
            -35,
            42 + Math.random() * 32,
            2.3,
            72 - Math.random() * 144,
            245,
            216,
            ge,
            Math.random() * 0.87,
          );
        break;
    }
  }
  drawBeams(e, t, a, o) {
    if (o) return;
    a &&
      (e.save(),
      e.translate(ee.cx, ee.cy),
      e.scale(1, 0.8),
      e.rotate(t * 0.24),
      (e.globalAlpha = 0.24),
      e.drawImage(this.beams, -570, -570, 1140, 1140),
      e.restore());
    const s = this.flashes.items;
    for (let c = 0; c < s.length; c++) {
      const d = s[c];
      if (!d.visible) continue;
      const r = d.age / d.life;
      (e.save(),
        e.translate(d.x, d.y),
        e.rotate(r * 0.55),
        (e.globalAlpha = (1 - r) ** 2 * 0.72),
        e.drawImage(d.rosy ? this.bloom : this.beams, -1024, -1024, 2048, 2048),
        e.restore());
    }
  }
  drawRings(e, t) {
    const a = this.rings.items;
    for (let o = 0; o < a.length; o++) {
      const s = a[o];
      if (!s.visible || (s.kind === "tap") !== t) continue;
      const c = s.age / s.life,
        d = 1 - c,
        r = s.kind,
        u = s.radius * (1 - (r === "hex" ? 0.36 : 0.82) * d ** 2);
      (e.save(), e.translate(s.x, s.y), e.rotate(s.angle), (e.globalAlpha = d));
      let i = ge;
      switch (r) {
        case "water":
          (e.scale(1, 0.34), (i = "#50eaff"));
          break;
        case "sonic":
          (e.scale(0.36, 1), (i = "#ff9b27"));
          break;
        case "portal":
          e.scale(0.59, 1);
          break;
        case "decoy":
          i = "#bd99ff";
          break;
        case "pat":
          i = "#ff75ac";
          break;
        case "hex":
          i = tt;
          break;
        case "dizzy":
          (e.scale(1, 0.55), (i = "#fff0cc"));
          break;
      }
      if (
        (e.beginPath(),
        r === "hex" ? ut(e, u) : e.arc(0, 0, u, 0, Q),
        r === "hex" && ((e.fillStyle = "#d4ffff88"), e.fill()),
        (e.shadowColor = i),
        (e.shadowBlur = t ? 5 : 13),
        (e.strokeStyle = i),
        (e.lineWidth = (t ? 4 : 12) * d + 1),
        e.stroke(),
        (e.shadowBlur = 0),
        (e.strokeStyle = r === "pat" ? "#fff3a4" : "#fff"),
        (e.lineWidth = (t ? 1.7 : 4) * d + 0.6),
        e.stroke(),
        (r === "hex" || r === "portal" || r === "sonic") &&
          (e.scale(0.87, 0.87),
          e.beginPath(),
          r === "hex" ? ut(e, u) : e.arc(0, 0, u, 0, Q),
          (e.strokeStyle = "#fff3af"),
          e.stroke(),
          r === "portal"))
      ) {
        e.rotate(c * 1.6);
        for (let h = 0; h < 8; h++) (nt(e, u, 0, 16, ge), e.rotate(Q / 8));
      }
      e.restore();
    }
  }
  drawTrails(e, t, a) {
    if (a) return;
    const { vx: o, vy: s } = t.charVel,
      c = Math.hypot(o, s);
    if (c > 240) {
      (e.save(),
        e.translate(t.charPos.x, t.charPos.y),
        e.rotate(Math.atan2(s, o)),
        (e.globalAlpha = Math.min(0.55, c / 2200)));
      const h = Math.min(285, c * 0.2);
      for (let l = -1; l <= 1; l++)
        ((e.fillStyle = l === 0 ? "#fff" : N[t.stage].theme.accent),
          e.beginPath(),
          e.moveTo(-h + l * 24, l * 36),
          e.quadraticCurveTo(-h / 2, l * 62 - 13, 0, l * 50 - 12),
          e.lineTo(0, l * 50 + 11),
          e.quadraticCurveTo(-h / 2, l * 62 + 10, -h + l * 24, l * 36),
          e.fill());
      e.restore();
    }
    const d = this.ghosts.items,
      r = t.transform.mode === "portrait" ? 490 : 420,
      u = r / 2;
    for (let h = 0; h < d.length; h++) {
      const l = d[h];
      if (!l.visible) continue;
      const y = this.assets.tinted.get(l.path);
      y &&
        (e.save(),
        e.translate(l.x, l.y),
        e.rotate(l.rotation),
        e.scale(l.sx, l.sy),
        (e.globalAlpha = l.opacity * (1 - l.age / l.life)),
        e.drawImage(y, -u, -u, r, r),
        e.restore());
    }
    const i = this.bolts.items;
    for (let h = 0; h < i.length; h++) {
      const l = i[h];
      if (!l.visible) continue;
      const y = Math.floor(l.age * 32);
      (y !== l.frame &&
        (l.displace(0, xt, Math.min(l.length * 0.2, 73)), (l.frame = y)),
        e.save(),
        e.translate(l.x, l.y),
        e.rotate(l.angle),
        (e.globalAlpha = (1 - l.age / l.life) * (y % 2 ? 0.75 : 1)),
        (e.lineJoin = "round"),
        e.beginPath(),
        e.moveTo(0, 0));
      for (let S = 1; S <= xt; S++) e.lineTo((l.length * S) / xt, l.offsets[S]);
      ((e.shadowBlur = 18),
        (e.shadowColor = "#9255ff"),
        (e.lineWidth = 13),
        (e.strokeStyle = "#9245ff9c"),
        e.stroke(),
        (e.shadowBlur = 6),
        (e.shadowColor = tt),
        (e.lineWidth = 7),
        (e.strokeStyle = y % 2 ? ge : tt),
        e.stroke(),
        (e.lineWidth = 3),
        (e.strokeStyle = "#fff"),
        e.stroke(),
        e.restore());
    }
  }
  drawForeground(e, t) {
    const a = this.particles.items;
    for (let o = 0; o < a.length; o++) {
      const s = a[o];
      if (!s.visible) continue;
      const c = s.age / s.life,
        d = t ? s.age * 0.35 : s.age,
        r = s.size * 0.5 * (1 - c ** 3 * 0.46);
      switch (
        (e.save(),
        e.translate(s.x + d * s.vx, s.y + d * (s.vy + 0.5 * d * s.gravity)),
        e.rotate(s.angle + s.spin * d),
        (e.globalAlpha = Math.min(1, (1 - c) * 2.2)),
        (e.fillStyle = s.color),
        s.kind)
      ) {
        case "spark":
          ((e.shadowColor = s.color),
            (e.shadowBlur = 6),
            nt(e, 0, 0, r, s.color));
          break;
        case "drop":
          pa(e, r);
          break;
        case "petal":
          (e.beginPath(),
            e.ellipse(0, 0, r * 0.45, r, 0, 0, Q),
            (e.fillStyle = "#ffb229"),
            e.fill(),
            e.beginPath(),
            e.ellipse(-r * 0.13, 0, r * 0.23, r * 0.87, 0, 0, Q),
            (e.fillStyle = "#fff389"),
            e.fill());
          break;
        case "shard":
          (e.scale(0.46, 1),
            ut(e, r),
            e.fill(),
            (e.strokeStyle = "#fff"),
            (e.lineWidth = 2),
            e.stroke(),
            e.beginPath(),
            e.moveTo(-r / 2, -r * 0.86),
            e.lineTo(r, 0),
            e.lineTo(-r / 2, r * 0.86),
            (e.fillStyle = "#ffffffa8"),
            e.fill());
          break;
        case "confetti":
          (e.scale(Math.cos(d * 14 + s.angle), 1),
            e.fillRect(-r / 2, -r, r, r * 2),
            (e.fillStyle = "#ffffff78"),
            e.fillRect(-r / 2, -r, r, r * 0.52));
          break;
        case "puff":
          ((e.fillStyle = "#fff9edcf"),
            e.beginPath(),
            e.arc(0, 0, r, 0, Q),
            e.arc(r * 0.76, 0, r * 0.6, 0, Q),
            e.fill(),
            (e.strokeStyle = "#dfa677"),
            (e.lineWidth = 2),
            e.beginPath(),
            e.arc(0, 0, r * 0.61, 0.7, Q),
            e.arc(r * 0.18, 0, r * 0.43, 0, Math.PI * 1.4),
            e.stroke());
          break;
        default: {
          const u =
            s.kind === "goldHeart"
              ? this.assets.tinted.get(I.heart)
              : this.assets.images.get(I[s.kind]);
          u && e.drawImage(u, -r, -r, 2 * r, 2 * r);
        }
      }
      e.restore();
    }
  }
}
const ie = Math.PI * 2,
  at = "#ffe27c",
  St = "#99faff";
function Et(n) {
  return n.transform.mode === "portrait" ? 490 : 420;
}
function Va() {
  const n = Ge(Ce, we);
  ((n.globalCompositeOperation = "lighter"), (n.fillStyle = "#fff"));
  let e = 0;
  for (let t = 0; t < 28; t++) {
    const a = (t + 1) / 28,
      o = a * a * (3 - 2 * a);
    ((n.globalAlpha = o - e),
      (e = o),
      n.beginPath(),
      n.ellipse(640, 480, 622 - t, 470 - t, 0, 0, ie),
      n.fill());
  }
  return n.canvas;
}
function Ft(n, e) {
  const t = Ge(256, 256),
    a = t.createRadialGradient(128, 128, 0, 128, 128, 128);
  return (
    a.addColorStop(0, n),
    a.addColorStop(0.56, e),
    a.addColorStop(1, e.slice(0, 7) + "00"),
    (t.fillStyle = a),
    t.fillRect(0, 0, 256, 256),
    t.canvas
  );
}
function Ya() {
  const n = Ge(Ce, we);
  (n.translate(ee.cx, ee.cy), n.scale(ee.rx, ee.ry));
  const e = n.createRadialGradient(0, 0, 0, 0, 0, 1.12);
  return (
    e.addColorStop(0, "#ff91b000"),
    e.addColorStop(0.55, "#ff76a611"),
    e.addColorStop(0.84, "#ff549e62"),
    e.addColorStop(0.88, "#ff72b5d0"),
    e.addColorStop(0.894, "#fff3a5"),
    e.addColorStop(0.91, "#ff9b80ac"),
    e.addColorStop(1, "#ff7b9600"),
    (n.fillStyle = e),
    n.fillRect(-1.12, -1.12, 2.24, 2.24),
    n.canvas
  );
}
function Ua() {
  const n = Ge(1, 1).createLinearGradient(-125, -135, 116, 145);
  return (
    n.addColorStop(0, "#fff7bb6b"),
    n.addColorStop(0.21, "#abfff948"),
    n.addColorStop(0.25, "#ffffff7a"),
    n.addColorStop(0.32, "#f7f0ff11"),
    n.addColorStop(0.63, "#ffe3f509"),
    n.addColorStop(0.86, "#a4dfff48"),
    n.addColorStop(1, "#ffe3ac88"),
    n
  );
}
class Wa {
  constructor(e) {
    f(this, "c");
    f(this, "assets", new Ba());
    f(this, "fx", new $a(this.assets));
    f(this, "mask", Va());
    f(this, "arena", Ge(Ce, we));
    f(this, "rim", Ya());
    f(this, "prism", Ua());
    f(this, "rose", Ft("#fff5ce", "#ff87af99"));
    f(this, "teaseGlow", Ft("#ffe5fb", "#c084fc88"));
    f(this, "baitGlow", Ft("#fffbe0", "#fbbf2499"));
    f(this, "shadow", Ft("#45255486", "#4e284640"));
    f(this, "dust", Ft("#fff", "#fff6b897"));
    f(this, "motion", window.matchMedia?.("(prefers-reduced-motion: reduce)"));
    f(this, "initialCursor");
    f(this, "initialBackground");
    f(this, "initialWidth");
    f(this, "initialHeight");
    f(this, "source");
    f(this, "stage");
    f(this, "time", 0);
    f(this, "hit", 0);
    f(this, "touching", !1);
    f(this, "cursorHidden", !1);
    f(this, "disposed", !1);
    f(this, "width", 0);
    f(this, "height", 0);
    f(this, "dpr", 0);
    this.canvas = e;
    const t = e.getContext("2d");
    if (!t) throw new Error("Canvas 2D is unavailable");
    ((this.c = t),
      (this.initialCursor = e.style.cursor),
      (this.initialBackground = e.style.backgroundImage),
      (this.initialWidth = e.style.width),
      (this.initialHeight = e.style.height));
  }
  preload(e) {
    return this.assets.preload(e);
  }
  onEvent(e, t) {
    this.disposed ||
      (e.type === "STAGE_START" &&
        ((this.hit = 0), (this.touching = !1), (this.time = 0)),
      (e.type === "PAT_LANDED" || e.type === "SHIELD_SHATTER") &&
        (this.hit = 0.17),
      this.fx.onEvent(e, t));
  }
  resize(e) {
    const { vw: t, vh: a, dpr: o } = e.transform;
    if (this.width === t && this.height === a && this.dpr === o) return;
    ((this.width = t), (this.height = a), (this.dpr = o));
    const s = Math.round(t * o),
      c = Math.round(a * o);
    (this.canvas.width !== s && (this.canvas.width = s),
      this.canvas.height !== c && (this.canvas.height = c),
      (this.canvas.style.width = t + "px"),
      (this.canvas.style.height = a + "px"),
      (this.c.imageSmoothingEnabled = !0),
      (this.c.imageSmoothingQuality = "high"));
  }
  render(e, t) {
    if (this.disposed) return;
    this.resize(e);
    const a = this.c,
      { ox: o, oy: s, scale: c, dpr: d } = e.transform,
      r = !!this.motion?.matches,
      u = e.paused && e.phase !== "clear" ? 0 : t;
    this.time += u;
    const i = r ? 0 : this.time,
      h = r ? 0 : Math.min(6, Math.max(0, e.shakeIntensity)),
      l = e.charPos.x,
      y = e.charState === "idle" ? Math.sin(i * 2.6) : 0,
      S = e.charPos.y - Math.abs(e.charSpring.hopY) - 3.5 * y,
      M = e.pointer.isTouch && e.pointer.pressed && e.modal === "none";
    (M && !this.touching && this.fx.tap(e.pointer.screenX, e.pointer.screenY),
      (this.touching = M),
      a.setTransform(1, 0, 0, 1, 0, 0),
      a.clearRect(0, 0, this.canvas.width, this.canvas.height),
      a.setTransform(
        c * d,
        0,
        0,
        c * d,
        (o + h * Math.sin(i * 187)) * d,
        (s + h * Math.cos(i * 231)) * d,
      ),
      this.drawArena(e.stage),
      this.ambient(e.stage, i),
      this.fx.drawBeams(a, i, e.heartRushActive, r),
      e.heartRushActive &&
        ((a.globalAlpha = 0.8 + 0.2 * Math.sin(i * ie * 1.2)),
        a.drawImage(this.rim, 0, 0),
        (a.globalAlpha = 1)),
      this.ground(e),
      this.fx.drawTrails(a, e, r),
      this.decoy(e, i),
      this.character(e, l, S, y),
      this.status(e, l, S, i),
      this.fx.drawForeground(a, r),
      a.setTransform(d, 0, 0, d, 0, 0),
      this.fx.drawRings(a, !0),
      this.glove(e, i, r),
      this.fx.tick(u),
      (this.hit = Math.max(0, this.hit - u)));
  }
  drawArena(e) {
    const t = this.assets.images.get(N[e].arenaAsset);
    if (this.stage !== e || (t && this.source !== t)) {
      this.stage = e;
      const a = document.getElementById("backdrop-gradient");
      this.canvas.style.backgroundImage =
        !a || getComputedStyle(a).backgroundImage === "none"
          ? this.initialBackground || N[e].theme.backdropCss
          : this.initialBackground;
    }
    if (t) {
      if (this.source !== t) {
        const a = this.arena;
        ((a.globalCompositeOperation = "source-over"),
          a.drawImage(t, 0, 0, Ce, we),
          (a.globalCompositeOperation = "destination-in"),
          a.drawImage(this.mask, 0, 0),
          (this.source = t));
      }
      this.c.drawImage(this.arena.canvas, 0, 0);
    }
  }
  ambient(e, t) {
    const a = this.c,
      o = this.assets.images.get(I.bubble);
    (a.save(),
      a.beginPath(),
      a.ellipse(ee.cx, ee.cy, ee.rx, ee.ry, 0, 0, ie),
      a.clip(),
      e === "seraph" &&
        (a.save(),
        a.translate(ee.cx + 315 * Math.sin(t * 0.47), ee.cy),
        a.rotate(0.38),
        (a.globalAlpha = 0.19),
        a.drawImage(this.dust, -84, -790, 168, 1580),
        a.restore()));
    for (let s = 0; s < 34; s++) {
      const c = (0.618034 * s + 0.05) % 1,
        d = (0.379 * s + t * (0.023 + (s % 6) * 0.006)) % 1,
        r = 170 + 940 * c + Math.sin(t * 1.35 + s) * 16,
        u = ee.cy + (1 - d * 2) * 383 * Math.sqrt(4 * c * (1 - c)),
        i = 0.5 + 0.5 * Math.sin(t * 2.1 + s * 3.7),
        h = 8 + (s % 7) * 4;
      ((a.globalAlpha = Math.sin(d * Math.PI) * (0.34 + i * 0.52)),
        e === "whale" && o && s % 3 !== 0
          ? a.drawImage(o, r - h / 2, u - h / 2, h, h)
          : e === "starcat" || s % 4 === 0
            ? nt(a, r, u, (4 + i * 8) * (0.5 + c), s % 2 ? "#fff" : at)
            : a.drawImage(this.dust, r - h / 2, u - h / 2, h, h));
    }
    a.restore();
  }
  ground(e) {
    const t = this.c,
      a = Et(e) / 292,
      o = Math.min(1, Math.abs(e.charSpring.hopY) / 105),
      s = (211 - 69 * o) * a;
    ((t.globalAlpha = 0.8 - o * 0.48),
      t.drawImage(
        this.shadow,
        e.charPos.x - s / 2,
        e.charPos.y + 101 * a,
        s,
        54 * a,
      ),
      (t.globalAlpha = 1),
      this.fx.drawRings(t, !1));
  }
  decoy(e, t) {
    const a = e.decoy;
    if (!a?.active) return;
    if (e.stage !== "starcat" && !a.tease) return;
    const o = this.c,
      s = Et(e),
      c = s / 2,
      d = s / 292,
      r = a.tease ? N[e.stage].charAssets.tease : N[e.stage].charAssets.smug,
      u =
        this.assets.tinted.get(r) ??
        this.assets.images.get(r) ??
        this.assets.images.get(N[e.stage].charAssets.idle);
    (o.save(),
      o.translate(a.x, a.y + Math.sin(t * 3.8) * 4),
      o.rotate(a.rotRad),
      o.scale(a.facing, 1),
      (o.globalAlpha = a.alpha * (0.61 + 0.12 * Math.sin(t * 8))),
      u &&
        ((o.shadowBlur = 18),
        (o.shadowColor = a.tease ? "#e879f9" : St),
        o.drawImage(u, -c, -c, s, s),
        (o.shadowBlur = 0)),
      (o.globalAlpha = a.alpha));
    for (let i = 0; i < 7; i++) {
      const h = t * 1.9 + (i * ie) / 7;
      nt(
        o,
        127 * d * Math.cos(h),
        139 * d * Math.sin(h),
        (10 + 6 * Math.sin(h * 3 + t)) * d,
        i % 2 ? (a.tease ? "#f472b6" : at) : a.tease ? "#c084fc" : St,
      );
    }
    o.restore();
  }
  character(e, t, a, o) {
    const s = N[e.stage].charAssets,
      c =
        this.assets.images.get(s[e.charState]) ??
        this.assets.images.get(s.idle);
    if (!c) return;
    const d = this.c,
      r = Et(e),
      u = r / 2,
      i = r / 292,
      h = e.charSpring,
      l = e.charState === "bliss",
      isTease = e.charState === "tease";
    if (l || e.baitActive) {
      const y = 426 * i;
      d.drawImage(
        e.baitActive ? this.baitGlow : this.rose,
        t - y / 2,
        a - y / 2,
        y,
        y,
      );
    } else if (isTease) {
      const y = 390 * i;
      d.save();
      d.globalAlpha = 0.72;
      d.drawImage(this.teaseGlow, t - y / 2, a - y / 2, y, y);
      d.restore();
    }
    (d.save(),
      d.translate(t, a),
      d.rotate(h.rotRad),
      d.scale(h.facing * h.scaleX, h.scaleY * (1 + 0.022 * o)),
      (l || isTease || e.baitActive || this.hit > 0 || e.hitstopMs > 0) &&
        ((d.shadowBlur = 12 + this.hit * 74),
        (d.shadowColor = isTease ? "#e879f9" : at)),
      d.drawImage(c, -u, -u, r, r),
      this.hit > 0 &&
        ((d.globalCompositeOperation = "screen"),
        (d.globalAlpha = this.hit * 2),
        d.drawImage(c, -u, -u, r, r)),
      d.restore());
  }
  status(e, t, a, o) {
    const s = this.c,
      c = Et(e) / 292;
    if ((s.save(), s.translate(t, a), e.stage === "seraph" && e.shieldActive)) {
      (s.save(), s.rotate(o * 0.38));
      const d = (164 + 3 * Math.sin(o * 3.5)) * c;
      (ut(s, d),
        (s.fillStyle = this.prism),
        s.fill(),
        (s.lineJoin = "round"),
        (s.shadowColor = St),
        (s.shadowBlur = 14),
        (s.lineWidth = 7 * c),
        (s.strokeStyle = "#79edffe0"),
        s.stroke(),
        (s.shadowBlur = 0),
        (s.lineWidth = 3 * c),
        (s.strokeStyle = "#fffbe4"),
        s.stroke(),
        ut(s, d - 9 * c),
        (s.lineWidth = 2 * c),
        (s.strokeStyle = "#ffda7c"),
        s.stroke());
      for (let r = 0; r < 6; r++)
        ((s.fillStyle = r % 2 ? "#56cbed" : "#e8ab4b"),
          s.beginPath(),
          s.arc(d, 0, 9 * c, 0, ie),
          s.fill(),
          nt(s, d, 0, (18 + 4 * Math.sin(o * 4 + r)) * c, r % 2 ? St : at),
          s.rotate(ie / 6));
      s.restore();
    }
    if (e.baitActive) {
      const pulse = 1 + 0.06 * Math.sin(o * 7.5),
        rad = 146 * c * pulse;
      s.save();
      s.strokeStyle = "#fbbf24dd";
      s.lineWidth = 4 * c;
      s.setLineDash([14 * c, 10 * c]);
      s.rotate(o * 0.9);
      s.beginPath();
      s.arc(0, 0, rad, 0, ie);
      s.stroke();
      s.setLineDash([]);
      s.restore();
    }
    if (e.charState === "dizzy") {
      ((s.strokeStyle = "#fff2a8cb"),
        (s.lineWidth = 3 * c),
        s.beginPath(),
        s.ellipse(0, -136 * c, 83 * c, 19 * c, -0.1, 0, ie),
        s.stroke());
      for (let d = 0; d < 4; d++) {
        const r = o * 3.9 + (d * ie) / 4;
        (s.save(),
          s.translate(
            83 * c * Math.cos(r),
            (-136 + 19 * Math.sin(r) - 8 * Math.cos(r)) * c,
          ),
          s.rotate(r),
          s.beginPath());
        for (let u = 0; u < 10; u++) {
          const i = (u % 2 ? 7 : 16) * c;
          s.lineTo(i * Math.cos((u * ie) / 10), i * Math.sin((u * ie) / 10));
        }
        (s.closePath(),
          (s.fillStyle = at),
          s.fill(),
          (s.lineWidth = 2 * c),
          (s.strokeStyle = "#cc7c2f"),
          s.stroke(),
          s.restore());
      }
      (s.translate(
        107 * c * e.charSpring.facing,
        (-76 + 7 * Math.sin(o * 6)) * c,
      ),
        s.rotate(0.2 * e.charSpring.facing),
        pa(s, 25 * c));
    } else if (e.charState === "bliss") {
      const d = this.assets.images.get(I.heart);
      if (d)
        for (let r = 0; r < 6; r++) {
          const u = (o * 0.73 + r / 6) % 1,
            i = (18 + u * 16) * c;
          ((s.globalAlpha = Math.sin(u * Math.PI)),
            s.drawImage(
              d,
              (r % 2 ? 1 : -1) * (109 + 24 * Math.sin(o * 3 + r)) * c - i / 2,
              (47 - u * 234) * c,
              i,
              i,
            ));
        }
    } else if (e.charState === "tease") {
      for (let r = 0; r < 3; r++) {
        const u = (o * 0.92 + r / 3) % 1,
          side = r % 2 === 0 ? 1 : -1,
          nx = side * (98 + 20 * Math.sin(o * 4.5 + r * 2)) * c,
          ny = (-35 - u * 115) * c;
        s.save();
        s.globalAlpha = Math.sin(u * Math.PI) * 0.92;
        nt(s, nx, ny, (11 + 5 * Math.sin(o * 6 + r)) * c, r === 1 ? "#facc15" : "#f472b6");
        if (r !== 1) {
          s.font = `900 ${Math.round(24 * c)}px sans-serif`;
          s.textAlign = "center";
          s.textBaseline = "middle";
          s.lineWidth = 4 * c;
          s.strokeStyle = "#581c87";
          s.strokeText(r === 0 ? "♪" : "♡", nx + side * 14 * c, ny - 10 * c);
          s.fillStyle = r === 0 ? "#fde047" : "#f9a8d4";
          s.fillText(r === 0 ? "♪" : "♡", nx + side * 14 * c, ny - 10 * c);
        }
        s.restore();
      }
    }
    s.restore();
  }
  glove(e, t, a) {
    const o = this.c,
      s = e.pointer,
      c = s.pressed || s.patAnimMs > 0,
      d = e.heartRushActive ? I.gloveFever : c ? I.glovePat : I.gloveOpen,
      r = this.assets.images.get(d) ?? this.assets.images.get(I.gloveOpen),
      u = s.active && e.modal === "none" && !!r;
    if (
      (this.cursorHidden !== u &&
        ((this.cursorHidden = u),
        (this.canvas.style.cursor = u ? "none" : this.initialCursor)),
      !u || !r)
    )
      return;
    const i = Math.max(62, Math.min(126, 136 * e.transform.scale)),
      h = a
        ? 0
        : Math.min(1, Math.max(s.pressed ? 0.36 : 0, s.patAnimMs / 105));
    if (
      (o.save(),
      o.translate(
        s.screenX - (s.isTouch ? 24 : 0),
        s.screenY - (s.isTouch ? 62 : 0),
      ),
      a ||
        o.rotate((Math.max(-14, Math.min(16, s.vx * 0.017)) * Math.PI) / 180),
      e.heartRushActive)
    ) {
      const l = i * (0.79 + Math.sin(t * 7) * 0.06);
      o.drawImage(this.rose, -l, -l, l * 2, l * 2);
      for (let y = 0; y < 7; y++) {
        const S = t * 2.4 + (ie * y) / 7;
        nt(
          o,
          Math.cos(S) * i * 0.54,
          Math.sin(S) * i * 0.54,
          i * (0.078 + 0.028 * Math.sin(3 * S)),
          y % 2 ? "#ff79ad" : at,
        );
      }
    }
    (o.scale(1 + 0.14 * h, 1 - 0.2 * h),
      o.drawImage(r, -0.45 * i, -0.52 * i, i, i),
      o.restore());
  }
  dispose() {
    ((this.disposed = !0),
      this.assets.dispose(),
      this.fx.clear(),
      (this.source = void 0),
      (this.canvas.style.cursor = this.initialCursor),
      (this.canvas.style.backgroundImage = this.initialBackground),
      (this.canvas.style.width = this.initialWidth),
      (this.canvas.style.height = this.initialHeight),
      this.c.setTransform(1, 0, 0, 1, 0, 0),
      this.c.clearRect(0, 0, this.canvas.width, this.canvas.height));
  }
}
function Za(n) {
  return new Wa(n);
}
function mt(n) {
  const e = Math.max(0, Math.floor(n / 1e3)),
    t = Math.floor(e / 60),
    a = e % 60;
  return `${t}:${a < 10 ? "0" : ""}${a}`;
}
const ga = {
  whale: ["#D6FFFC", "#8EE6E5", "#4EA5DE"],
  sunflower: ["#FFF6DA", "#FCD996", "#EEA85F"],
  seraph: ["#F5EEFF", "#DFCBFA", "#BBA4EC"],
  starcat: ["#6A54B8", "#45378C", "#241F62"],
};
function _t(n) {
  return `<svg class="book-star-svg" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.4l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.2 6.2 20.3l1.1-6.5-4.7-4.6 6.5-.9L12 2.4z"
      fill="${n ? "#FFD43B" : "#FFF4F8"}"
      stroke="#603434"
      stroke-width="2"
      stroke-linejoin="round"/>
  </svg>`;
}
function Xa() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="#603434" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`;
}
function ye(n, e, t, a, o, s) {
  const c = Math.min(s, a / 2, o / 2);
  (n.beginPath(),
    n.moveTo(e + c, t),
    n.arcTo(e + a, t, e + a, t + o, c),
    n.arcTo(e + a, t + o, e, t + o, c),
    n.arcTo(e, t + o, e, t, c),
    n.arcTo(e, t, e + a, t, c),
    n.closePath());
}
function Nt(n) {
  return new Promise((e) => {
    const t = new Image();
    ((t.decoding = "async"),
      (t.onload = () => e(t)),
      (t.onerror = () => e(null)),
      (t.src = n));
  });
}
function qa(n, e, t, a, o, s) {
  const c = e.naturalWidth / Math.max(1, e.naturalHeight),
    d = o / Math.max(1, s);
  let r = 0,
    u = 0,
    i = e.naturalWidth,
    h = e.naturalHeight;
  (c > d
    ? ((i = e.naturalHeight * d), (r = (e.naturalWidth - i) / 2))
    : ((h = e.naturalWidth / d), (u = (e.naturalHeight - h) / 2)),
    n.drawImage(e, r, u, i, h, t, a, o, s));
}
function Ka(n, e, t, a, o, s) {
  const c = e.naturalWidth / Math.max(1, e.naturalHeight),
    d = o / Math.max(1, s);
  let r = o,
    u = s;
  c > d ? (u = o / c) : (r = s * c);
  const i = t + (o - r) / 2,
    h = a + (s - u) / 2;
  n.drawImage(e, i, h, r, u);
}
async function ja(n, e) {
  const t = N[n.stage],
    a = e === "zh",
    [o, s, c] = await Promise.all([
      Nt(t.arenaAsset),
      Nt(t.charAssets.bliss),
      Nt(I.heart),
    ]),
    d = 375,
    r = 500,
    u = document.createElement("canvas");
  ((u.width = d * 2), (u.height = r * 2));
  const i = u.getContext("2d");
  if (!i) return;
  (i.scale(2, 2),
    (i.imageSmoothingEnabled = !0),
    (i.imageSmoothingQuality = "high"));
  const h =
      "'Fredoka', 'ZCOOL KuaiLe', 'HarmonyOS Sans SC', 'PingFang SC', 'Microsoft YaHei UI', sans-serif",
    l = "#603434",
    [y, S, M] = ga[n.stage];
  (i.save(), ye(i, 4, 4, d - 8, r - 8, 26), i.clip());
  const T = i.createLinearGradient(0, 0, 0, r);
  (T.addColorStop(0, y),
    T.addColorStop(0.54, S),
    T.addColorStop(1, M),
    (i.fillStyle = T),
    i.fillRect(0, 0, d, r),
    i.save(),
    i.translate(d / 2, 76));
  const V = 16;
  i.fillStyle = t.theme.isDark
    ? "rgba(255, 240, 210, 0.14)"
    : "rgba(255, 250, 214, 0.42)";
  for (let k = 0; k < V; k++) {
    const P = (k * Math.PI * 2) / V,
      D = P + Math.PI / V;
    (i.beginPath(),
      i.moveTo(0, 0),
      i.arc(0, 0, 320, P, D),
      i.closePath(),
      i.fill());
  }
  i.restore();
  const oe = a ? "🎉 成功摸到啦！" : "🎉 Got to Pet Her!";
  (i.save(), ye(i, 74, 18, 206, 40, 20));
  const X = i.createLinearGradient(0, 18, 0, 58);
  (X.addColorStop(0, "#FFF6B3"),
    X.addColorStop(0.55, "#FFD544"),
    X.addColorStop(1, "#F5A623"),
    (i.fillStyle = X),
    i.fill(),
    (i.lineWidth = 3),
    (i.strokeStyle = l),
    i.stroke(),
    (i.fillStyle = l),
    (i.font = `900 17px ${h}`),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"),
    i.fillText(oe, 177, 39, 186),
    i.restore(),
    n.isNewRecord &&
      (i.save(),
      i.translate(42, 34),
      i.rotate(-0.18),
      ye(i, -26, -12, 52, 24, 12),
      (i.fillStyle = "#FF477E"),
      i.fill(),
      (i.lineWidth = 2.5),
      (i.strokeStyle = l),
      i.stroke(),
      (i.fillStyle = "#FFFFFF"),
      (i.font = `900 11px ${h}`),
      (i.textAlign = "center"),
      (i.textBaseline = "middle"),
      i.fillText(a ? "新纪录!" : "NEW!", 0, 1),
      i.restore()),
    i.save(),
    i.translate(d / 2, 186),
    i.rotate(-0.02),
    ye(i, -158, -112, 316, 226, 20),
    (i.fillStyle = "#FFFFFF"),
    (i.shadowColor = "rgba(48, 22, 42, 0.24)"),
    (i.shadowBlur = 16),
    (i.shadowOffsetY = 6),
    i.fill(),
    (i.shadowColor = "transparent"),
    (i.lineWidth = 3.5),
    (i.strokeStyle = l),
    i.stroke(),
    i.save(),
    ye(i, -148, -102, 296, 178, 14),
    i.clip(),
    o
      ? qa(i, o, -148, -102, 296, 178)
      : ((i.fillStyle = t.theme.cardBg), i.fillRect(-148, -102, 296, 178)),
    s &&
      ((i.shadowColor = "rgba(48, 22, 42, 0.32)"),
      (i.shadowBlur = 10),
      (i.shadowOffsetY = 5),
      Ka(i, s, -105, -96, 210, 168),
      (i.shadowColor = "transparent")),
    c &&
      (i.drawImage(c, -138, -92, 28, 28),
      i.drawImage(c, 108, -86, 24, 24),
      i.drawImage(c, -126, 44, 22, 22),
      i.drawImage(c, 104, 42, 26, 26)),
    i.restore(),
    ye(i, -148, -102, 296, 178, 14),
    (i.lineWidth = 2),
    (i.strokeStyle = "rgba(96, 52, 52, 0.24)"),
    i.stroke(),
    (i.fillStyle = l),
    (i.font = `900 14px ${h}`),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"));
  const Re = a ? `${t.nameZh} · ${t.titleZh}` : `${t.nameEn} · ${t.titleEn}`;
  (i.fillText(Re, 0, 95),
    i.restore(),
    i.save(),
    i.translate(326, 48),
    i.rotate(0.18),
    i.beginPath(),
    i.arc(0, 0, 32, 0, Math.PI * 2),
    (i.fillStyle = l),
    i.fill(),
    i.beginPath(),
    i.arc(0, -1, 29, 0, Math.PI * 2));
  const L = i.createLinearGradient(-28, -28, 28, 28);
  (n.rank === "S"
    ? (L.addColorStop(0, "#FF7AB8"),
      L.addColorStop(0.35, "#FFD84D"),
      L.addColorStop(0.7, "#6EF7C8"),
      L.addColorStop(1, "#9D82FF"))
    : n.rank === "A"
      ? (L.addColorStop(0, "#FF99B8"),
        L.addColorStop(0.6, "#FF5E8E"),
        L.addColorStop(1, "#FFB84D"))
      : (L.addColorStop(0, "#8EF5E2"), L.addColorStop(1, "#44C4D8")),
    (i.fillStyle = L),
    i.fill(),
    (i.lineWidth = 3),
    (i.strokeStyle = "#FFFFFF"),
    i.stroke(),
    (i.font = `900 30px ${h}`),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"),
    (i.lineWidth = 5),
    (i.lineJoin = "round"),
    (i.strokeStyle = l),
    i.strokeText(n.rank, 0, -4),
    (i.fillStyle = "#FFFFFF"),
    i.fillText(n.rank, 0, -4),
    (i.font = `900 11px ${h}`),
    (i.lineWidth = 2.6),
    (i.lineJoin = "round"),
    (i.strokeStyle = l),
    i.strokeText("★".repeat(n.stars), 0, 16),
    (i.fillStyle = "#FFD43B"),
    i.fillText("★".repeat(n.stars), 0, 16),
    i.restore());
  const q = a ? n.titleZh : n.titleEn;
  (i.save(), ye(i, 26, 316, d - 52, 46, 23));
  const W = i.createLinearGradient(26, 316, d - 26, 362);
  (W.addColorStop(0, "#FF649E"),
    W.addColorStop(0.5, "#FF8D6B"),
    W.addColorStop(1, "#FFB73B"),
    (i.fillStyle = W),
    i.fill(),
    (i.lineWidth = 3.5),
    (i.strokeStyle = l),
    i.stroke(),
    (i.font = `900 18px ${h}`),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"),
    (i.lineWidth = 4.5),
    (i.lineJoin = "round"),
    (i.strokeStyle = l),
    i.strokeText(q, d / 2, 340, d - 78),
    (i.fillStyle = "#FFFFFF"),
    i.fillText(q, d / 2, 340, d - 78),
    i.restore());
  const G = [
      { label: a ? "通关用时" : "Clear Time", value: mt(n.clearTimeMs) },
      { label: a ? "最高连闪" : "Max Combo", value: `${n.maxCombo} HIT!` },
      { label: a ? "收集爱心" : "Hearts", value: `${n.targetHearts} ♥` },
    ],
    O = 104,
    Y = 62,
    A = 10,
    K = (d - (O * 3 + A * 2)) / 2,
    C = 380;
  for (let k = 0; k < G.length; k++) {
    const P = K + k * (O + A);
    (i.save(),
      ye(i, P, C, O, Y, 16),
      (i.fillStyle = "#FFFFFF"),
      i.fill(),
      (i.lineWidth = 2.5),
      (i.strokeStyle = l),
      i.stroke(),
      (i.fillStyle = "rgba(96, 52, 52, 0.72)"),
      (i.font = `800 11px ${h}`),
      (i.textAlign = "center"),
      (i.textBaseline = "middle"),
      i.fillText(G[k].label, P + O / 2, C + 20),
      (i.fillStyle = l),
      (i.font = `900 16px ${h}`),
      i.fillText(G[k].value, P + O / 2, C + 42),
      i.restore());
  }
  ((i.fillStyle = t.theme.isDark
    ? "rgba(244, 236, 255, 0.92)"
    : "rgba(96, 52, 52, 0.8)"),
    (i.font = `800 11.5px ${h}`),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"),
    i.fillText(
      a ? "《怎么都摸不到！萌娘大作战》" : "Can't Pet Me! Anime Arcade",
      d / 2,
      470,
    ),
    i.restore(),
    ye(i, 4, 4, d - 8, r - 8, 26),
    (i.lineWidth = 4),
    (i.strokeStyle = l),
    i.stroke());
  const te = `cant-pet-me-${n.stage}-${n.rank}.png`,
    j = (k, P) => {
      const D = document.createElement("a");
      ((D.href = k),
        (D.download = te),
        (D.rel = "noopener"),
        document.body.appendChild(D),
        D.click(),
        document.body.removeChild(D),
        P && setTimeout(() => URL.revokeObjectURL(k), 1500));
    };
  await new Promise((k) => {
    typeof u.toBlob == "function"
      ? u.toBlob((P) => {
          (P ? j(URL.createObjectURL(P), !0) : j(u.toDataURL("image/png"), !1),
            k());
        }, "image/png")
      : (j(u.toDataURL("image/png"), !1), k());
  });
}
function Ja(n, e) {
  const t = document.createElement("div");
  ((t.className = "hud-modal-layer"),
    (t.dataset.open = "false"),
    n.appendChild(t));
  let a = null,
    o = "none",
    s = null,
    c = null,
    d = null,
    r = null,
    u = null,
    i = null,
    prevMode = null,
    prevHaptics = null,
    prevDodges = -1;
  const h = document.createElement("section");
  ((h.className = "candy-modal-panel modal-book"),
    h.setAttribute("role", "dialog"),
    h.setAttribute("aria-modal", "true"),
    (h.dataset.active = "false"));
  const l = document.createElement("div");
  ((l.className = "modal-book-ribbon"), h.appendChild(l));
  const y = document.createElement("button");
  ((y.type = "button"),
    (y.className = "candy-circle-btn modal-close-btn"),
    (y.innerHTML = Xa()),
    y.addEventListener("click", () => e({ type: "TOGGLE_BOOK", open: !1 })),
    h.appendChild(y));
  const S = document.createElement("div");
  ((S.className = "book-grid"), h.appendChild(S));
  const M = $.map((b) => {
    const g = N[b],
      p = document.createElement("div");
    ((p.className = "book-card"),
      (p.tabIndex = 0),
      (p.dataset.stage = b),
      p.style.setProperty("--card-bg", g.theme.cardBg),
      p.style.setProperty("--card-ink", g.theme.ink));
    const E = document.createElement("span");
    ((E.className = "book-current-ribbon"), p.appendChild(E));
    const x = document.createElement("div");
    ((x.className = "book-portrait-well"),
      (x.style.backgroundImage = `url(${g.arenaAsset})`));
    const Z = document.createElement("span");
    ((Z.className = "book-cleared-chip"), x.appendChild(Z));
    const H = document.createElement("img");
    ((H.className = "book-portrait-img"),
      (H.src = g.charAssets.idle),
      (H.alt = g.nameZh),
      (H.decoding = "async"),
      x.appendChild(H));
    const B = document.createElement("img");
    ((B.className = "book-vfx-icon"),
      (B.src = g.vfxAsset),
      (B.alt = ""),
      B.setAttribute("aria-hidden", "true"),
      x.appendChild(B),
      p.appendChild(x));
    const $e = document.createElement("div");
    $e.className = "book-header-row";
    const Ve = document.createElement("div");
    Ve.className = "book-name";
    const Ye = document.createElement("div");
    ((Ye.className = "book-stars"), $e.append(Ve, Ye), p.appendChild($e));
    const Ue = document.createElement("div");
    Ue.className = "book-tags-row";
    const We = document.createElement("span");
    We.className = "book-mech-pill";
    const Fe = document.createElement("span");
    ((Fe.className = "book-heart-chip tabular"),
      (Fe.textContent = `♥ ${g.targetHearts}`),
      Ue.append(We, Fe),
      p.appendChild(Ue));
    const Ze = document.createElement("div");
    Ze.className = "book-meta-row";
    const Xe = document.createElement("div");
    Xe.className = "book-stats-pair";
    const qe = document.createElement("span");
    qe.className = "book-stat-chip tabular";
    const Ke = document.createElement("span");
    ((Ke.className = "book-stat-chip tabular"), Xe.append(qe, Ke));
    const _e = document.createElement("span");
    ((_e.className = "book-diff"),
      (_e.textContent =
        "★".repeat(g.difficulty) + "☆".repeat(4 - g.difficulty)),
      Ze.append(Xe, _e),
      p.appendChild(Ze));
    const le = document.createElement("button");
    ((le.type = "button"),
      (le.className = "candy-cta candy-cta-pink book-cta"),
      p.appendChild(le));
    const Ne = () => {
      if (a && b === a.stage && a.phase !== "clear") {
        a.paused
          ? e({ type: "TOGGLE_PAUSE", paused: !1 })
          : e({ type: "TOGGLE_BOOK", open: !1 });
        return;
      }
      e({ type: "SELECT_STAGE", stage: b });
    };
    return (
      p.addEventListener("click", Ne),
      p.addEventListener("keydown", (Me) => {
        (Me.key === "Enter" || Me.key === " ") && (Me.preventDefault(), Ne());
      }),
      le.addEventListener("click", (Me) => {
        (Me.stopPropagation(), Ne());
      }),
      S.appendChild(p),
      {
        stage: b,
        cardEl: p,
        ribbonEl: E,
        clearedChipEl: Z,
        portraitWellEl: x,
        portraitImgEl: H,
        nameEl: Ve,
        starsEl: Ye,
        mechEl: We,
        heartChipEl: Fe,
        bestTimeEl: qe,
        bestComboEl: Ke,
        diffEl: _e,
        ctaEl: le,
      }
    );
  });
  t.appendChild(h);
  const T = document.createElement("section");
  ((T.className = "candy-modal-panel modal-pause"),
    T.setAttribute("role", "dialog"),
    T.setAttribute("aria-modal", "true"),
    (T.dataset.active = "false"));
  const V = document.createElement("div");
  ((V.className = "pause-title-badge"), T.appendChild(V));
  const oe = document.createElement("div");
  oe.className = "pause-stage-summary tabular";
  const X = document.createElement("span"),
    Re = document.createElement("span");
  (oe.append(X, Re), T.appendChild(oe));
  const L = document.createElement("div");
  L.className = "pause-actions";
  const q = document.createElement("button");
  ((q.type = "button"),
    (q.className = "candy-cta candy-cta-pink"),
    q.addEventListener("click", () => e({ type: "TOGGLE_PAUSE", paused: !1 })));
  const modeBtn = document.createElement("button");
  ((modeBtn.type = "button"),
    (modeBtn.className = "candy-cta candy-cta-gold"),
    modeBtn.addEventListener("click", () => e({ type: "TOGGLE_MODE" })));
  const W = document.createElement("button");
  ((W.type = "button"),
    (W.className = "candy-cta candy-cta-gold"),
    W.addEventListener("click", () => e({ type: "RETRY_STAGE" })));
  const G = document.createElement("button");
  ((G.type = "button"),
    (G.className = "candy-cta candy-cta-white"),
    G.addEventListener("click", () => e({ type: "TOGGLE_BOOK", open: !0 })));
  const O = document.createElement("button");
  ((O.type = "button"),
    (O.className = "candy-cta candy-cta-mint"),
    O.addEventListener("click", () => e({ type: "TOGGLE_MUTE" })));
  const hapticsBtn = document.createElement("button");
  ((hapticsBtn.type = "button"),
    (hapticsBtn.className = "candy-cta candy-cta-mint"),
    hapticsBtn.addEventListener("click", () => e({ type: "TOGGLE_HAPTICS" })),
    L.append(q, modeBtn, W, G, O, hapticsBtn),
    T.appendChild(L),
    t.appendChild(T));
  const Y = document.createElement("section");
  ((Y.className = "modal-victory-wrap"),
    Y.setAttribute("role", "dialog"),
    Y.setAttribute("aria-modal", "true"),
    (Y.dataset.active = "false"));
  const A = document.createElement("div");
  A.className = "victory-poster";
  const K = document.createElement("div");
  ((K.className = "victory-sunburst"),
    K.setAttribute("aria-hidden", "true"),
    A.appendChild(K));
  const C = document.createElement("div");
  C.className = "victory-header";
  const te = document.createElement("span");
  te.className = "victory-new-tag";
  const j = document.createElement("div");
  j.className = "victory-banner-pill";
  const k = document.createElement("div");
  k.className = "victory-rank-seal";
  const P = document.createElement("span");
  P.className = "victory-rank-letter";
  const D = document.createElement("span");
  ((D.className = "victory-rank-stars"),
    k.append(P, D),
    C.append(te, j, k),
    A.appendChild(C));
  const he = document.createElement("div");
  he.className = "victory-polaroid";
  const ue = document.createElement("div");
  ue.className = "victory-polaroid-window";
  const re = document.createElement("img");
  ((re.className = "victory-chibi-img"), (re.alt = ""), ue.appendChild(re));
  for (const b of ["h1", "h2", "h3", "h4"]) {
    const g = document.createElement("img");
    ((g.className = `victory-sparkle-heart ${b}`),
      (g.src = I.heart),
      (g.alt = ""),
      g.setAttribute("aria-hidden", "true"),
      ue.appendChild(g));
  }
  const be = document.createElement("div");
  ((be.className = "victory-polaroid-caption"),
    he.append(ue, be),
    A.appendChild(he));
  const ve = document.createElement("div");
  ((ve.className = "victory-meme-pill"), A.appendChild(ve));
  const Se = document.createElement("div");
  Se.className = "victory-stats-strip";
  const U = () => {
      const b = document.createElement("div");
      b.className = "victory-stat-tile";
      const g = document.createElement("span");
      g.className = "victory-stat-label";
      const p = document.createElement("span");
      return (
        (p.className = "victory-stat-value tabular"),
        b.append(g, p),
        Se.appendChild(b),
        { labelEl: g, valEl: p }
      );
    },
    Oe = U(),
    ze = U(),
    Ee = U();
  A.appendChild(Se);
  const F = document.createElement("div");
  ((F.className = "victory-brand-footer"), A.appendChild(F), Y.appendChild(A));
  const ae = document.createElement("div");
  ae.className = "victory-actions";
  const xe = document.createElement("button");
  ((xe.type = "button"),
    (xe.className = "candy-cta candy-cta-pink victory-actions-primary"),
    xe.addEventListener("click", () => e({ type: "NEXT_STAGE" })));
  const Te = document.createElement("div");
  Te.className = "victory-actions-row";
  const me = document.createElement("button");
  ((me.type = "button"),
    (me.className = "candy-cta candy-cta-gold"),
    me.addEventListener("click", () => e({ type: "RETRY_STAGE" })));
  const ne = document.createElement("button");
  ((ne.type = "button"),
    (ne.className = "candy-cta candy-cta-white"),
    ne.addEventListener("click", () => {
      (a?.phase === "clear" && e({ type: "RETRY_STAGE" }),
        e({ type: "TOGGLE_BOOK", open: !0 }));
    }));
  const z = document.createElement("button");
  ((z.type = "button"),
    (z.className = "candy-cta candy-cta-mint"),
    z.addEventListener("click", () => {
      const b = a,
        g = b?.victorySummary;
      if (!b || !g) return;
      const p = b.lang === "zh";
      ((z.disabled = !0),
        (z.textContent = p ? "生成中..." : "Saving..."),
        ja(g, b.lang)
          .then(() => {
            z.textContent = p ? "已保存 ✓" : "Saved ✓";
          })
          .catch(() => {
            z.textContent = p ? "保存失败" : "Failed";
          })
          .finally(() => {
            ((z.disabled = !1),
              i !== null && window.clearTimeout(i),
              (i = window.setTimeout(() => {
                const E = (a?.lang ?? b.lang) === "zh";
                ((z.textContent = E ? "保存战绩图" : "Save Poster"),
                  (i = null));
              }, 1800)));
          }));
    }),
    Te.append(me, ne, z),
    ae.append(xe, Te),
    Y.appendChild(ae),
    t.appendChild(Y),
    t.addEventListener("click", (b) => {
      b.target !== t ||
        !a ||
        (a.modal === "book"
          ? e({ type: "TOGGLE_BOOK", open: !1 })
          : a.modal === "pause" && e({ type: "TOGGLE_PAUSE", paused: !1 }));
    }));
  const ot = (b) => {
    b.key !== "Escape" ||
      !a ||
      (a.modal === "book"
        ? (b.preventDefault(), e({ type: "TOGGLE_BOOK", open: !1 }))
        : a.modal === "pause"
          ? (b.preventDefault(), e({ type: "TOGGLE_PAUSE", paused: !1 }))
          : a.modal === "none" &&
            a.phase !== "clear" &&
            (b.preventDefault(), e({ type: "TOGGLE_PAUSE", paused: !0 })));
  };
  window.addEventListener("keydown", ot);
  function He(b) {
    const g = b.lang === "zh",
      isUntouch = b.mode === "untouchable";
    ((l.textContent = isUntouch
      ? g
        ? "😈 永远摸不到 · 图鉴 😈"
        : "😈 Untouchable Cast 😈"
      : g
        ? "✦ 萌物图鉴 ✦"
        : "✦ Cat Book ✦"),
      y.setAttribute("aria-label", g ? "关闭图鉴" : "Close Cat Book"),
      h.setAttribute("aria-label", g ? "萌物图鉴" : "Cat Book"));
    for (const p of M) {
      const E = N[p.stage],
        x = b.save.records[p.stage],
        Z = b.stage === p.stage;
      ((p.cardEl.dataset.current = String(Z)),
        (p.cardEl.dataset.cleared = String(!isUntouch && x.cleared)),
        (p.ribbonEl.textContent = g ? "当前" : "Active"));
      const H = isUntouch
        ? E.charAssets.tease
        : x.cleared
          ? E.charAssets.bliss
          : E.charAssets.idle;
      (p.portraitImgEl.getAttribute("src") !== H && (p.portraitImgEl.src = H),
        (p.portraitImgEl.alt = g
          ? `${E.nameZh} ${E.titleZh}`
          : `${E.nameEn} ${E.titleEn}`),
        (p.clearedChipEl.textContent = x.bestRank
          ? g
            ? `已通关 · ${x.bestRank}`
            : `Cleared · ${x.bestRank}`
          : g
            ? "已通关"
            : "Cleared"),
        (p.nameEl.textContent = g
          ? `${E.nameZh} · ${E.titleZh}`
          : `${E.nameEn} · ${E.titleEn}`),
        (p.starsEl.innerHTML =
          _t(x.stars >= 1) + _t(x.stars >= 2) + _t(x.stars >= 3)),
        (p.mechEl.textContent = g ? E.mechanicZh : E.mechanicEn),
        (p.heartChipEl.textContent = isUntouch
          ? g
            ? "😈 摸不到"
            : "😈 ∞"
          : `♥ ${E.targetHearts}`));
      if (isUntouch) {
        ((p.bestTimeEl.textContent = g
          ? `最高躲闪 ${x.untouchableBest}次`
          : `Best ${x.untouchableBest} dodges`),
          (p.bestComboEl.textContent = g
            ? `最高 ${x.maxCombo} HIT`
            : `Max ${x.maxCombo} HIT`));
      } else {
        const B = x.bestTimeMs !== null ? mt(x.bestTimeMs) : "--:--";
        ((p.bestTimeEl.textContent = g ? `最佳 ${B}` : `Best ${B}`),
          (p.bestComboEl.textContent = g
            ? `最高 ${x.maxCombo} HIT`
            : `Max ${x.maxCombo} HIT`));
      }
      Z && b.phase !== "clear"
        ? ((p.ctaEl.textContent = g ? "继续游戏" : "Continue"),
          (p.ctaEl.className = "candy-cta candy-cta-pink book-cta"))
        : isUntouch
          ? ((p.ctaEl.textContent = g ? "去被她气 😈" : "Challenge 😈"),
            (p.ctaEl.className = "candy-cta candy-cta-pink book-cta"))
          : x.cleared
            ? ((p.ctaEl.textContent = g ? "再摸一次 ♥" : "Pet Again ♥"),
              (p.ctaEl.className = "candy-cta candy-cta-gold book-cta"))
            : ((p.ctaEl.textContent = g ? "开始挑战" : "Challenge!"),
              (p.ctaEl.className = "candy-cta candy-cta-pink book-cta"));
    }
  }
  function ke(b) {
    const g = b.lang === "zh",
      p = N[b.stage],
      isUntouch = b.mode === "untouchable";
    (T.setAttribute("aria-label", g ? "暂停游戏" : "Game Paused"),
      (V.textContent = g ? "暂停休息中" : "Paused"),
      (X.textContent = g
        ? `${p.nameZh} · ${p.titleZh}`
        : `${p.nameEn} · ${p.titleEn}`),
      (Re.textContent = isUntouch
        ? g
          ? `😈 摸不到 ×${b.untouchableDodges} · 最高 ${b.untouchableBest}`
          : `😈 Dodged ×${b.untouchableDodges} · Best ${b.untouchableBest}`
        : `♥ ${b.hearts}/${b.targetHearts} · ${mt(b.elapsedMs)}`),
      (q.textContent = g ? "继续游戏" : "Resume"),
      (modeBtn.textContent = isUntouch
        ? g
          ? "切换：常规摸摸模式"
          : "Mode: Switch to Normal"
        : g
          ? "😈 切换：永远摸不到模式"
          : "😈 Mode: Untouchable"),
      (W.textContent = g ? "重新挑战" : "Restart Stage"),
      (G.textContent = g ? "切换萌娘 (图鉴)" : "Cat Book"),
      (O.textContent = g
        ? `音效开关：${b.muted ? "已静音" : "开启"}`
        : `Sound: ${b.muted ? "MUTED" : "ON"}`),
      (hapticsBtn.textContent = g
        ? `手机振动：${b.hapticsEnabled ? "开启" : "已关闭"}`
        : `Haptics: ${b.hapticsEnabled ? "ON" : "OFF"}`));
  }
  function Pe(b, g) {
    const p = b.lang === "zh",
      E = N[g.stage],
      [x, Z, H] = ga[g.stage];
    (Y.setAttribute("aria-label", p ? "通关战绩卡" : "Victory Share Card"),
      (A.dataset.dark = String(E.theme.isDark)),
      A.style.setProperty(
        "--poster-bg",
        `linear-gradient(180deg, ${x} 0%, ${Z} 54%, ${H} 100%)`,
      ),
      (j.textContent = p ? "🎉 成功摸到啦！" : "🎉 Got to Pet Her!"),
      (te.textContent = p ? "新纪录!" : "NEW!"),
      (te.dataset.visible = String(g.isNewRecord)),
      (k.dataset.rank = g.rank),
      (P.textContent = g.rank),
      (D.textContent = "★".repeat(g.stars)),
      (ue.style.backgroundImage = `url(${E.arenaAsset})`),
      re.getAttribute("src") !== E.charAssets.bliss &&
        (re.src = E.charAssets.bliss),
      (re.alt = p ? E.nameZh : E.nameEn),
      (be.textContent = p
        ? `${E.nameZh} · ${E.titleZh}`
        : `${E.nameEn} · ${E.titleEn}`),
      (ve.textContent = p ? g.titleZh : g.titleEn),
      (Oe.labelEl.textContent = p ? "通关用时" : "Clear Time"),
      (Oe.valEl.textContent = mt(g.clearTimeMs)),
      (ze.labelEl.textContent = p ? "最高连闪" : "Max Combo"),
      (ze.valEl.textContent = `${g.maxCombo} HIT!`),
      (Ee.labelEl.textContent = p ? "收集爱心" : "Hearts"),
      (Ee.valEl.textContent = `${g.targetHearts} ♥`),
      (F.textContent = p
        ? "《怎么都摸不到！萌娘大作战》"
        : "Can't Pet Me! Anime Arcade"));
    const B = $[$.length - 1] === g.stage;
    ((xe.textContent = B
      ? p
        ? "回到第一关 →"
        : "Loop Stage 1 →"
      : p
        ? "下一关 →"
        : "Next Stage →"),
      (me.textContent = p ? "再玩一局" : "Retry"),
      (ne.textContent = p ? "萌物图鉴" : "Cat Book"),
      i === null && (z.textContent = p ? "保存战绩图" : "Save Poster"));
  }
  return {
    sync(b) {
      a = b;
      const g = b.modal,
        p = g !== o,
        E = b.lang !== s,
        x = b.stage !== c,
        Z = b.muted !== d,
        H = b.save !== r,
        B = b.victorySummary !== u,
        modeChanged = b.mode !== prevMode,
        hapticsChanged = b.hapticsEnabled !== prevHaptics,
        dodgesChanged = b.untouchableDodges !== prevDodges;
      (p &&
        ((t.dataset.open = String(g !== "none")),
        (h.dataset.active = String(g === "book")),
        (T.dataset.active = String(g === "pause")),
        (Y.dataset.active = String(g === "victory")),
        document.body.classList.toggle("modal-open", g !== "none")),
        g === "book" && (p || E || x || H || modeChanged)
          ? He(b)
          : g === "pause" &&
              (p || E || x || Z || modeChanged || hapticsChanged || dodgesChanged)
            ? ke(b)
            : g === "victory" &&
              b.victorySummary &&
              (p || E || B) &&
              Pe(b, b.victorySummary),
        (o = g),
        (s = b.lang),
        (c = b.stage),
        (d = b.muted),
        (r = b.save),
        (u = b.victorySummary),
        (prevMode = b.mode),
        (prevHaptics = b.hapticsEnabled),
        (prevDodges = b.untouchableDodges));
    },
    dispose() {
      (window.removeEventListener("keydown", ot),
        i !== null && (window.clearTimeout(i), (i = null)),
        document.body.classList.remove("modal-open"),
        t.remove());
    },
  };
}
const Qa = {
  whale: "#67CDD1",
  sunflower: "#F7D8A4",
  seraph: "#D7C2F1",
  starcat: "#5B4CB5",
};
function es() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h11.5v16H7a2.5 2.5 0 0 0-2.5 2V5.5z"
      fill="#FFE2EC" stroke="#603434" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M4.5 19a2.2 2.2 0 0 1 2.2-2.2H18.5" fill="none" stroke="#603434" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M12.1 12.6c-1.8-1.3-2.9-2.2-2.9-3.4a1.7 1.7 0 0 1 2.9-1.1 1.7 1.7 0 0 1 2.9 1.1c0 1.2-1.1 2.1-2.9 3.4z"
      fill="#FF5C96" stroke="#603434" stroke-width="1.3" stroke-linejoin="round"/>
  </svg>`;
}
function ts() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="13" r="8" fill="#FFF7DF" stroke="#603434" stroke-width="2.3"/>
    <path d="M9.5 3h5M12 9.2V13l2.6 1.8" fill="none" stroke="#603434" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}
function as() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.5 9.5h3.8l4.9-4.1v13.2l-4.9-4.1H4.5z" fill="#603434" stroke="#603434" stroke-width="1.6" stroke-linejoin="round"/>
    <g class="sound-waves" fill="none" stroke="#603434" stroke-width="2.2" stroke-linecap="round">
      <path d="M16.2 9.1a3.8 3.8 0 0 1 0 5.8"/>
      <path d="M18.6 6.8a7 7 0 0 1 0 10.4"/>
    </g>
    <path class="mute-slash" d="M4.5 4.5l15 15" fill="none" stroke="#E8345A" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`;
}
function la(n) {
  return n
    ? `<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 6.2l10.2 5.8-10.2 5.8z" fill="#603434" stroke="#603434" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="6.5" y="5.5" width="4" height="13" rx="1.6" fill="#603434"/>
    <rect x="13.5" y="5.5" width="4" height="13" rx="1.6" fill="#603434"/>
  </svg>`;
}
function ss() {
  return `<svg class="hud-speech-tail" viewBox="0 0 18 14" aria-hidden="true">
    <path class="tail-fill" d="M2 0 C3 7, 1 11, 0 13 C6 12, 13 7, 16 0 Z"/>
    <path class="tail-stroke" d="M2 0 C3 7, 1 11, 0 13 C6 12, 13 7, 16 0"/>
  </svg>`;
}
function ns(n, e) {
  const t = document.getElementById("app"),
    a = document.getElementById("backdrop-bleed"),
    o = document.querySelector('meta[name="theme-color"]'),
    s = window.matchMedia?.("(prefers-reduced-motion: reduce)"),
    c = () => !!s?.matches,
    d = (m) => !c() && typeof m.animate == "function";
  n.textContent = "";
  const r = document.createElement("div");
  ((r.className = "hud-fever-halo"),
    r.setAttribute("aria-hidden", "true"),
    n.appendChild(r));
  const u = document.createElement("header");
  u.className = "hud-topbar";
  const i = document.createElement("div");
  i.className = "hud-top-left";
  const h = document.createElement("button");
  ((h.type = "button"),
    (h.className = "candy-pill hud-book-btn"),
    (h.innerHTML = es()));
  const l = document.createElement("span");
  (h.appendChild(l), i.appendChild(h));
  const y = document.createElement("div");
  y.className = "hud-top-center";
  const S = document.createElement("div");
  S.className = "hud-heart-bar-wrap";
  const M = document.createElement("img");
  ((M.className = "hud-heart-emblem"),
    (M.src = I.heart),
    (M.alt = ""),
    M.setAttribute("aria-hidden", "true"));
  const T = document.createElement("div");
  ((T.className = "hud-heart-track"),
    (T.dataset.empty = "true"),
    T.setAttribute("role", "progressbar"),
    T.setAttribute("aria-valuemin", "0"));
  const V = document.createElement("div");
  V.className = "hud-heart-fill";
  const oe = document.createElement("div");
  ((oe.className = "hud-heart-readout tabular"),
    (oe.textContent = "0/30"),
    T.append(V, oe),
    S.append(M, T));
  const X = document.createElement("div");
  ((X.className = "hud-fever-pill"), (X.dataset.active = "false"));
  const Re = document.createElement("span"),
    L = document.createElement("div");
  L.className = "hud-fever-timer";
  const q = document.createElement("div");
  ((q.className = "hud-fever-timer-fill"),
    L.appendChild(q),
    X.append(Re, L),
    y.append(S, X));
  const W = document.createElement("div");
  W.className = "hud-top-right";
  const G = document.createElement("button");
  ((G.type = "button"),
    (G.className = "candy-pill hud-lang-btn"),
    (G.textContent = "EN/中"),
    G.addEventListener("click", () => e({ type: "TOGGLE_LANG" })));
  const O = document.createElement("div");
  ((O.className = "candy-pill hud-timer-pill tabular"), (O.innerHTML = ts()));
  const Y = document.createElement("span");
  ((Y.textContent = "0:00"), O.appendChild(Y));
  const A = document.createElement("button");
  ((A.type = "button"),
    (A.className = "candy-circle-btn"),
    (A.dataset.muted = "false"),
    (A.innerHTML = as()),
    A.addEventListener("click", () => e({ type: "TOGGLE_MUTE" })));
  const K = document.createElement("button");
  ((K.type = "button"),
    (K.className = "candy-circle-btn"),
    (K.innerHTML = la(!1)),
    K.addEventListener("click", () => e({ type: "TOGGLE_PAUSE" })),
    W.append(G, O, A, K),
    u.append(i, y, W),
    n.appendChild(u));
  const C = document.createElement("div");
  ((C.className = "hud-combo"),
    (C.dataset.visible = "false"),
    (C.dataset.tier = "1"),
    C.setAttribute("aria-live", "polite"));
  const te = document.createElement("div");
  te.className = "hud-combo-burst-wrap";
  const j = document.createElement("img");
  ((j.className = "hud-combo-burst"),
    (j.src = I.starburst),
    (j.alt = ""),
    j.setAttribute("aria-hidden", "true"),
    te.appendChild(j));
  const k = document.createElement("div");
  k.className = "hud-combo-text";
  const P = document.createElement("span");
  P.className = "combo-layer-wrap combo-num-wrap tabular";
  const D = document.createElement("span");
  ((D.className = "combo-stroke"), (D.textContent = "1"));
  const he = document.createElement("span");
  ((he.className = "combo-fill"),
    he.setAttribute("aria-hidden", "true"),
    (he.textContent = "1"),
    P.append(D, he));
  const ue = document.createElement("span");
  ue.className = "combo-layer-wrap combo-label-wrap";
  const re = document.createElement("span");
  ((re.className = "combo-stroke"), (re.textContent = "HIT!"));
  const be = document.createElement("span");
  ((be.className = "combo-fill"),
    be.setAttribute("aria-hidden", "true"),
    (be.textContent = "HIT!"),
    ue.append(re, be),
    k.append(P, ue));
  const ve = document.createElement("div");
  ((ve.className = "hud-combo-sparks"), ve.setAttribute("aria-hidden", "true"));
  const Se = [];
  for (let m = 0; m < 8; m++) {
    const v = document.createElement("span");
    ((v.className = "combo-spark"), ve.appendChild(v), Se.push(v));
  }
  (C.append(te, k, ve), n.appendChild(C));
  const U = document.createElement("div");
  ((U.className = "hud-shield"),
    (U.dataset.visible = "false"),
    (U.dataset.state = "active"));
  const Oe = document.createElement("span");
  ((Oe.className = "hud-shield-star"), (Oe.textContent = "✦"));
  const ze = document.createElement("span"),
    Ee = document.createElement("span");
  ((Ee.className = "hud-shield-shimmer"),
    Ee.setAttribute("aria-hidden", "true"),
    U.append(Oe, ze, Ee),
    n.appendChild(U));
  const F = document.createElement("div");
  ((F.className = "hud-speech"),
    (F.dataset.visible = "false"),
    (F.dataset.kind = "taunt"),
    (F.dataset.side = "right"),
    (F.dataset.vpos = "above"));
  const ae = document.createElement("div");
  ae.className = "hud-speech-inner";
  const xe = document.createElement("span"),
    Te = document.createElement("span");
  ((Te.className = "hud-speech-bliss-heart"),
    (Te.textContent = "♥"),
    Te.setAttribute("aria-hidden", "true"),
    ae.append(xe, Te),
    ae.insertAdjacentHTML("beforeend", ss()),
    F.appendChild(ae),
    n.appendChild(F));
  const me = document.createElement("div");
  me.className = "hud-bottom-dock";
  const ne = document.createElement("div");
  ((ne.className = "hud-first-hint"), (ne.dataset.visible = "false"));
  const z = document.createElement("span");
  ((z.className = "hud-hint-hand"),
    (z.textContent = "✋"),
    z.setAttribute("aria-hidden", "true"));
  const ot = document.createElement("span");
  ne.append(z, ot);
  const dockControls = document.createElement("div");
  dockControls.className = "hud-dock-controls";
  const modeBar = document.createElement("div");
  ((modeBar.className = "hud-mode-bar"), modeBar.setAttribute("role", "group"));
  const modeNormalBtn = document.createElement("button");
  ((modeNormalBtn.type = "button"),
    (modeNormalBtn.className = "hud-mode-btn"),
    (modeNormalBtn.dataset.mode = "normal"),
    (modeNormalBtn.dataset.active = "true"),
    modeNormalBtn.addEventListener("click", () =>
      e({ type: "SET_MODE", mode: "normal" }),
    ));
  const modeUntouchBtn = document.createElement("button");
  ((modeUntouchBtn.type = "button"),
    (modeUntouchBtn.className = "hud-mode-btn"),
    (modeUntouchBtn.dataset.mode = "untouchable"),
    (modeUntouchBtn.dataset.active = "false"),
    modeUntouchBtn.addEventListener("click", () =>
      e({ type: "SET_MODE", mode: "untouchable" }),
    ));
  modeBar.append(modeNormalBtn, modeUntouchBtn);
  const He = document.createElement("nav");
  He.className = "hud-stage-bar";
  const ke = document.createElement("button");
  ((ke.type = "button"),
    (ke.className = "hud-stage-arrow"),
    (ke.textContent = "‹"));
  const Pe = document.createElement("button");
  ((Pe.type = "button"), (Pe.className = "hud-stage-label"));
  const b = document.createElement("span");
  b.className = "hud-stage-index tabular";
  const g = document.createElement("span");
  Pe.append(b, g);
  const p = document.createElement("button");
  ((p.type = "button"),
    (p.className = "hud-stage-arrow"),
    (p.textContent = "›"),
    He.append(ke, Pe, p),
    dockControls.append(modeBar, He),
    me.append(ne, dockControls),
    n.appendChild(me));
  const E = document.createElement("div");
  ((E.className = "hud-preload-pill"), (E.dataset.visible = "false"));
  const x = document.createElement("span");
  x.className = "hud-preload-dot";
  const Z = document.createElement("span");
  ((Z.className = "tabular"), E.append(x, Z), n.appendChild(E));
  const H = Ja(n, e);
  let B = null;
  const $e = () => {
    if (B?.phase === "clear") {
      (e({ type: "RETRY_STAGE" }), e({ type: "TOGGLE_BOOK", open: !0 }));
      return;
    }
    e({ type: "TOGGLE_BOOK" });
  };
  (h.addEventListener("click", $e), Pe.addEventListener("click", $e));
  const Ve = (m) => {
    const v = B?.stage ?? "whale",
      se = $.indexOf(v),
      J = $[(se + m + $.length) % $.length];
    e({ type: "SELECT_STAGE", stage: J });
  };
  (ke.addEventListener("click", () => Ve(-1)),
    p.addEventListener("click", () => Ve(1)));
  let Ye = null,
    Ue = null,
    We = null,
    Fe = -1,
    Ze = -1,
    Xe = -1,
    qe = null,
    Ke = null,
    _e = null,
    le = -1,
    Ne = -1,
    Me = -1,
    pt = 0,
    Ut = null,
    kt = null,
    gt = "",
    Mt = null,
    rt = !1,
    Wt = "right",
    Zt = "above",
    Xt = null,
    qt = null,
    Kt = null,
    jt = null,
    Jt = -1,
    prevHudMode = null,
    prevUntouchDodges = -1,
    prevUntouchBest = -1,
    prevSaltKey = "";
  function ya() {
    if (!c())
      for (let m = 0; m < Se.length; m++) {
        const v = Se[m];
        if (typeof v.animate != "function") break;
        const se = (m / Se.length) * Math.PI * 2 + 0.25,
          J = 54 + (m % 2) * 18,
          Ae = Math.cos(se) * J,
          _ = Math.sin(se) * J;
        v.animate(
          [
            {
              opacity: 1,
              transform: "translate3d(0,0,0) scale(0.5) rotate(0deg)",
            },
            {
              opacity: 1,
              transform: `translate3d(${(Ae * 0.6).toFixed(1)}px, ${(_ * 0.6).toFixed(1)}px, 0) scale(1.15) rotate(90deg)`,
              offset: 0.45,
            },
            {
              opacity: 0,
              transform: `translate3d(${Ae.toFixed(1)}px, ${_.toFixed(1)}px, 0) scale(0.25) rotate(180deg)`,
            },
          ],
          { duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        );
      }
  }
  function ba() {
    d(M) &&
      M.animate(
        [
          { transform: "translateY(-52%) scale(1)" },
          {
            transform: "translateY(-52%) scale(1.24) rotate(-8deg)",
            offset: 0.38,
          },
          {
            transform: "translateY(-52%) scale(0.95) rotate(3deg)",
            offset: 0.75,
          },
          { transform: "translateY(-52%) scale(1) rotate(0deg)" },
        ],
        { duration: 280, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
      );
  }
  function va() {
    if (!d(U)) return;
    const v = B?.transform.mode === "portrait" ? "0%" : "-50%";
    U.animate(
      [
        {
          transform: `translateY(${v}) scale(1.28)`,
          filter: "brightness(2.2) drop-shadow(0 0 18px #ffffff)",
        },
        {
          transform: `translateY(${v}) translateX(-5px) scale(0.94)`,
          filter: "brightness(1.4)",
          offset: 0.35,
        },
        {
          transform: `translateY(${v}) translateX(4px) scale(0.86)`,
          filter: "saturate(0.35)",
          offset: 0.7,
        },
        { transform: `translateY(${v}) scale(1)`, filter: "saturate(0.28)" },
      ],
      { duration: 360, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
  }
  function Qt() {
    if (d(U)) {
      const v = B?.transform.mode === "portrait" ? "0%" : "-50%";
      U.animate(
        [
          { transform: `translateY(${v}) scale(0.9)` },
          { transform: `translateY(${v}) scale(1.2)`, offset: 0.45 },
          { transform: `translateY(${v}) scale(1)` },
        ],
        { duration: 340, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
      );
    }
    d(Ee) &&
      Ee.animate(
        [
          { opacity: 0.95, transform: "translateX(-110%)" },
          { opacity: 1, transform: "translateX(120%)" },
          { opacity: 0, transform: "translateX(130%)" },
        ],
        { duration: 540, easing: "ease-out" },
      );
  }
  function Sa(m) {
    const v = m.speech;
    if (!(!!v && m.modal === "none" && m.phase !== "clear") || !v) {
      rt &&
        ((F.dataset.visible = "false"),
        (F.style.opacity = "0"),
        (rt = !1),
        (gt = ""));
      return;
    }
    const J = m.lang === "zh" ? v.textZh : v.textEn,
      Ae = J !== gt || v.kind !== Mt || !rt;
    (J !== gt && ((xe.textContent = J), (gt = J)),
      v.kind !== Mt && ((F.dataset.kind = v.kind), (Mt = v.kind)),
      rt || ((F.dataset.visible = "true"), (rt = !0)),
      Ae &&
        d(ae) &&
        ae.animate(
          [
            { transform: "scale(0.72) translateY(6px)" },
            { transform: "scale(1.06) translateY(-2px)", offset: 0.65 },
            { transform: "scale(1) translateY(0)" },
          ],
          { duration: 190, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
        ));
    const _ = m.transform,
      Le = _.ox + m.charPos.x * _.scale,
      Be = _.oy + (m.charPos.y - Math.abs(m.charSpring.hopY)) * _.scale,
      je = ae.offsetWidth || 132,
      Je = ae.offsetHeight || 42,
      Ie = _.mode === "portrait" ? 116 : 74,
      Qe = _.mode === "portrait" ? 102 : 78,
      fe = Math.max(96, (_.mode === "portrait" ? 238 : 198) * _.scale),
      pe = Le > _.vw * 0.62,
      lt = pe ? "left" : "right",
      yt = Be - fe - Je,
      et = yt < Ie ? "below" : "above";
    (lt !== Wt && ((F.dataset.side = lt), (Wt = lt)),
      et !== Zt && ((F.dataset.vpos = et), (Zt = et)));
    const ea = Math.max(20, 56 * _.scale);
    let At = pe ? Le - ea - je : Le + ea,
      Ct =
        et === "above"
          ? yt
          : Be + Math.max(92, (_.mode === "portrait" ? 215 : 178) * _.scale);
    ((At = Math.max(12, Math.min(_.vw - je - 12, At))),
      (Ct = Math.max(Ie, Math.min(_.vh - Qe - Je, Ct))),
      (F.style.transform = `translate3d(${Math.round(At)}px, ${Math.round(Ct)}px, 0)`));
    const ta = v.kind === "urgent" ? 90 : 160,
      Ea = v.ttlMs < ta ? Math.max(0, v.ttlMs / ta) : 1;
    F.style.opacity = Ea.toFixed(2);
  }
  return {
    sync(m) {
      B = m;
      const v = m.lang === "zh",
        se = N[m.stage],
        isUntouch = m.mode === "untouchable",
        modeSwitched = m.mode !== prevHudMode;
      (m.stage !== Ye &&
        (t &&
          ((t.dataset.stage = m.stage),
          (t.dataset.dark = String(se.theme.isDark))),
        a && (a.style.backgroundImage = `url(${se.arenaAsset})`),
        o && (o.content = Qa[m.stage]),
        (pt = 0),
        (Ye = m.stage)),
        m.transform.mode !== Ue &&
          (t && (t.dataset.viewport = m.transform.mode),
          (Ue = m.transform.mode)));
      if (modeSwitched) {
        t && (t.dataset.mode = m.mode);
        modeNormalBtn.dataset.active = String(!isUntouch);
        modeUntouchBtn.dataset.active = String(isUntouch);
        modeNormalBtn.setAttribute("aria-pressed", String(!isUntouch));
        modeUntouchBtn.setAttribute("aria-pressed", String(isUntouch));
        Fe = -1;
        prevUntouchDodges = -1;
        prevUntouchBest = -1;
        _e = null;
        prevSaltKey = "";
        prevHudMode = m.mode;
      }
      const J =
        !m.pointer.isTouch &&
        m.modal === "none" &&
        !m.paused &&
        m.phase !== "clear";
      J !== Kt && (document.body.classList.toggle("hide-cursor", J), (Kt = J));
      const Ae =
        m.lang !== We ||
        b.textContent === "" ||
        g.dataset.stage !== m.stage ||
        modeSwitched;
      if (Ae) {
        ((l.textContent = v ? "萌物图鉴" : "Cat book"),
          h.setAttribute("aria-label", v ? "打开萌物图鉴" : "Open Cat book"),
          G.setAttribute("aria-label", v ? "切换中英文" : "Switch language"),
          A.setAttribute("aria-label", v ? "切换音效开关" : "Toggle mute"),
          K.setAttribute(
            "aria-label",
            v ? "暂停或继续游戏" : "Pause or resume",
          ),
          ke.setAttribute("aria-label", v ? "上一位萌娘" : "Previous stage"),
          p.setAttribute("aria-label", v ? "下一位萌娘" : "Next stage"),
          He.setAttribute(
            "aria-label",
            v ? "关卡快速切换" : "Quick stage switcher",
          ),
          modeBar.setAttribute("aria-label", v ? "游戏模式切换" : "Game mode"),
          (modeNormalBtn.textContent = v ? "常规摸摸" : "Normal"),
          (modeUntouchBtn.textContent = v ? "😈 永远摸不到" : "😈 Untouchable"),
          !isUntouch &&
            (Re.textContent = v ? "心动狂潮 ❤️ x2" : "Heart rush ❤️ x2"));
        const fe = $.indexOf(m.stage) + 1;
        ((b.textContent = `${fe}/${$.length}`),
          (g.textContent = v
            ? `${se.nameZh} · ${se.titleZh}`
            : `${se.nameEn} · ${se.titleEn}`),
          (g.dataset.stage = m.stage),
          (ze.textContent = m.shieldActive
            ? v
              ? "圣光护盾"
              : "One shield"
            : v
              ? "护盾破碎!"
              : "Shield broken!"),
          (We = m.lang));
      }
      if (isUntouch) {
        if (
          m.untouchableDodges !== prevUntouchDodges ||
          m.untouchableBest !== prevUntouchBest ||
          Ae
        ) {
          const wave =
              m.untouchableDodges === 0
                ? 0
                : m.untouchableDodges % 10 === 0
                  ? 10
                  : m.untouchableDodges % 10,
            pct =
              m.untouchableDodges > 0
                ? Math.min(100, 14 + 86 * (wave / 10))
                : 0;
          ((V.style.width = `${pct.toFixed(2)}%`),
            (T.dataset.empty = String(m.untouchableDodges <= 0)),
            T.setAttribute("aria-valuemax", "10"),
            T.setAttribute("aria-valuenow", String(wave)),
            (oe.textContent = v
              ? m.untouchableBest > 0
                ? `😈 摸不到 ×${m.untouchableDodges} · 最高 ${m.untouchableBest}`
                : `😈 摸不到 ×${m.untouchableDodges}`
              : m.untouchableBest > 0
                ? `😈 Dodged ×${m.untouchableDodges} · Best ${m.untouchableBest}`
                : `😈 Dodged ×${m.untouchableDodges}`),
            (prevUntouchDodges = m.untouchableDodges),
            (prevUntouchBest = m.untouchableBest));
        }
        const salt = getSaltTitle(m.untouchableDodges),
          saltKey = salt ? `${salt.min}|${m.lang}` : "";
        if (saltKey !== prevSaltKey) {
          X.dataset.active = String(!!salt);
          t && (t.dataset.fever = "false");
          if (salt) Re.textContent = v ? salt.zh : salt.en;
          prevSaltKey = saltKey;
        }
      } else {
        if (m.hearts !== Fe || m.targetHearts !== Ze) {
          const fe =
            m.hearts > 0
              ? Math.min(
                  100,
                  11 + 89 * (m.hearts / Math.max(1, m.targetHearts)),
                )
              : 0;
          ((V.style.width = `${fe.toFixed(2)}%`),
            (T.dataset.empty = String(m.hearts <= 0)),
            T.setAttribute("aria-valuemax", String(m.targetHearts)),
            T.setAttribute("aria-valuenow", String(m.hearts)),
            (oe.textContent = `${m.hearts}/${m.targetHearts}`),
            (Fe = m.hearts),
            (Ze = m.targetHearts));
        }
        if (
          (m.heartRushActive !== _e &&
            ((X.dataset.active = String(m.heartRushActive)),
            t && (t.dataset.fever = String(m.heartRushActive)),
            (_e = m.heartRushActive)),
          m.heartRushActive && m.heartRushDurationMs > 0)
        ) {
          const fe = Math.max(
              0,
              Math.min(1, m.heartRushRemainMs / m.heartRushDurationMs),
            ),
            pe = Math.round(fe * 100);
          pe !== le &&
            ((q.style.transform = `scaleX(${(pe / 100).toFixed(2)})`),
            (le = pe));
        } else le !== 100 && ((q.style.transform = "scaleX(1)"), (le = 100));
      }
      const _ = Math.max(0, Math.floor(m.elapsedMs / 1e3));
      (_ !== Xe && ((Y.textContent = mt(m.elapsedMs)), (Xe = _)),
        m.muted !== qe && ((A.dataset.muted = String(m.muted)), (qe = m.muted)),
        m.paused !== Ke && ((K.innerHTML = la(m.paused)), (Ke = m.paused)));
      const Le = m.combo > 0 && m.modal === "none" && m.phase !== "clear";
      if (m.combo !== Ne || m.comboTier !== Me) {
        const fe = Ne;
        if (Le) {
          const pe = String(m.combo);
          ((D.textContent = pe), (he.textContent = pe));
          const lt = m.comboTier || 1;
          ((C.dataset.tier = String(lt)), (C.dataset.visible = "true"));
          const yt = m.combo % 2 === 0 ? "-5deg" : "-10deg";
          C.style.setProperty("--combo-tilt", yt);
          const et = Math.min(
            1.32,
            1 + (Math.min(m.combo, 20) - 1) * (0.32 / 19),
          );
          (te.style.setProperty("--burst-scale", et.toFixed(3)),
            m.combo > fe &&
              ((pt = (pt + 28) % 360),
              te.style.setProperty("--burst-kick", `${pt}deg`),
              d(k) &&
                k.animate(
                  [
                    { transform: "scale(1.48)" },
                    { transform: "scale(0.95)", offset: 0.65 },
                    { transform: "scale(1)" },
                  ],
                  {
                    duration: 220,
                    easing: "cubic-bezier(0.22, 1.65, 0.36, 1)",
                  },
                ),
              m.combo % 5 === 0 && ya()));
        } else C.dataset.visible = "false";
        ((Ne = m.combo), (Me = m.comboTier));
      } else
        !Le && C.dataset.visible === "true"
          ? (C.dataset.visible = "false")
          : Le && C.dataset.visible !== "true" && (C.dataset.visible = "true");
      const Be =
        !isUntouch &&
        m.stage === "seraph" &&
        m.modal === "none" &&
        m.phase !== "clear";
      (Be !== Ut && ((U.dataset.visible = String(Be)), (Ut = Be)),
        m.shieldActive !== kt &&
          ((U.dataset.state = m.shieldActive ? "active" : "broken"),
          (ze.textContent = m.shieldActive
            ? v
              ? "圣光护盾"
              : "One shield"
            : v
              ? "护盾破碎!"
              : "Shield broken!"),
          kt === !1 && m.shieldActive && Be && Qt(),
          (kt = m.shieldActive)),
        Sa(m));
      const je =
          !m.firstInteractionDone &&
          m.modal === "none" &&
          m.phase !== "clear" &&
          m.loadingProgress >= 0.25,
        Je = m.pointer.isTouch || m.transform.mode === "portrait";
      (je !== Xt || Je !== qt || Ae) &&
        ((ne.dataset.visible = String(je)),
        (z.textContent = isUntouch ? "😈" : "✋"),
        (ot.textContent = isUntouch
          ? v
            ? "试着摸她吧…如果你摸得到的话"
            : "Try to pet her… if you can!"
          : Je
            ? v
              ? "用手指去摸摸她吧！"
              : "Tap or swipe to pet her!"
            : v
              ? "试着用小手去摸摸她吧！"
              : "Try petting her with the glove!"),
        (Xt = je),
        (qt = Je));
      const Ie = m.loadingProgress < 0.25,
        Qe = Math.min(99, Math.max(0, Math.round(m.loadingProgress * 100)));
      (Ie !== jt && ((E.dataset.visible = String(Ie)), (jt = Ie)),
        Ie &&
          (Qe !== Jt || Ae) &&
          ((Z.textContent = v ? `正在唤醒萌娘... ${Qe}%` : `Loading... ${Qe}%`),
          (Jt = Qe)),
        H.sync(m));
    },
    onEvent(m, v) {
      m.type === "PAT_LANDED" ||
      m.type === "BAIT_PSYCH" ||
      (m.type === "DODGE_CLASH" && m.untouchable)
        ? ba()
        : m.type === "SHIELD_SHATTER"
          ? va()
          : m.type === "SHIELD_REGEN" && Qt();
    },
    dispose() {
      (H.dispose(),
        document.body.classList.remove("hide-cursor"),
        (n.textContent = ""));
    },
  };
}
function is(n, e) {
  return ns(n, e);
}
const Tt = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96, 98, 100],
  os = [60, 64, 67, 71, 74, 76, 79, 83, 86, 88, 91, 96],
  rs = [
    { midi: 65, delay: 0, dur: 0.16 },
    { midi: 69, delay: 0.09, dur: 0.16 },
    { midi: 72, delay: 0.18, dur: 0.18 },
    { midi: 77, delay: 0.27, dur: 0.22 },
    { midi: 79, delay: 0.36, dur: 0.24 },
    { midi: 84, delay: 0.46, dur: 0.8 },
  ];
function R(n) {
  return 440 * Math.pow(2, (n - 69) / 12);
}
function ls(n) {
  const e = Math.max(1, Math.min(30, n)),
    t = Math.min(Tt.length - 1, Math.floor(((e - 1) / 29) * (Tt.length - 1)));
  return R(Tt[t] ?? 72);
}
function cs(n, e) {
  const t = Math.max(1, Math.floor(n.sampleRate * e)),
    a = n.createBuffer(1, t, n.sampleRate),
    o = a.getChannelData(0);
  let s = 1369949137;
  for (let c = 0; c < t; c++)
    ((s = (s * 1664525 + 1013904223) | 0),
      (o[c] = ((s >>> 8) / 16777215) * 2 - 1));
  return a;
}
function makeSilentKeepAliveWavUri() {
  const sampleRate = 22050,
    numSamples = Math.floor(sampleRate * 0.4),
    byteLength = 44 + numSamples * 2,
    bytes = new Uint8Array(byteLength),
    view = new DataView(bytes.buffer),
    writeStr = (off, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, !0);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, !0);
  view.setUint16(20, 1, !0);
  view.setUint16(22, 1, !0);
  view.setUint32(24, sampleRate, !0);
  view.setUint32(28, sampleRate * 2, !0);
  view.setUint16(32, 2, !0);
  view.setUint16(34, 16, !0);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, !0);
  let bin = "";
  const chunk = 8192;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, Math.min(bytes.length, i + chunk)));
  }
  return `data:audio/wav;base64,${btoa(bin)}`;
}
class HapticsEngine {
  constructor() {
    f(this, "enabled", !0);
    f(this, "suspended", !1);
    f(this, "lastAt", new Map());
    f(this, "supported", typeof navigator != "undefined" && typeof navigator.vibrate == "function");
  }
  setEnabled(e) {
    this.enabled = !!e;
    if (!this.enabled) this.cancel();
  }
  setSuspended(e) {
    this.suspended = !!e;
    if (this.suspended) this.cancel();
  }
  cancel() {
    if (!this.supported) return;
    try {
      navigator.vibrate(0);
    } catch {}
  }
  pulse(key, pattern, minIntervalMs = 45) {
    if (!this.supported || !this.enabled || this.suspended) return;
    const now = performance.now(),
      prev = this.lastAt.get(key) ?? -1e6;
    if (now - prev < minIntervalMs) return;
    this.lastAt.set(key, now);
    try {
      navigator.vibrate(pattern);
    } catch {}
  }
  onEvent(e) {
    if (!this.supported || !this.enabled || this.suspended) return;
    switch (e.type) {
      case "TOUCH_TAP":
        this.pulse("tap", e.near ? 13 : 9, 45);
        break;
      case "TOUCH_SWIPE":
        this.pulse("swipe", 7, 150);
        break;
      case "PAT_LANDED":
        this.pulse("pat", e.enterRush ? [18, 24, 24] : [16, 26, 12], 55);
        break;
      case "HEART_RUSH_START":
        this.pulse("rush", [18, 28, 28, 28, 44], 250);
        break;
      case "DODGE_CLASH":
        this.pulse(
          "dodge",
          e.untouchable || e.teased
            ? [14, 24, 12, 24, 24]
            : e.tier >= 2 || e.blinked
              ? [18, 18, 26]
              : [14, 22, 16],
          55,
        );
        break;
      case "BAIT_START":
        this.pulse("bait", [10, 45, 10], 200);
        break;
      case "BAIT_PSYCH":
        this.pulse("psych", [16, 22, 14, 22, 34], 120);
        break;
      case "SHIELD_SHATTER":
        this.pulse("shield", [32, 18, 48], 120);
        break;
      case "DIZZY_ENTER":
        this.pulse("dizzy", [22, 34, 16, 34, 26], 200);
        break;
      case "DECOY_POP":
        this.pulse("decoy", [18, 24, 12], 60);
        break;
      case "STAGE_CLEAR":
        this.pulse("clear", [26, 38, 26, 38, 64], 400);
        break;
      case "UI_CLICK":
        this.pulse("ui", 8, 35);
        break;
    }
  }
}
class ds {
  constructor(e, t, a) {
    f(this, "noiseShort");
    f(this, "lastPlayed", new Map());
    ((this.ctx = e),
      (this.out = t),
      (this.duck = a),
      (this.noiseShort = cs(e, 0.28)));
  }
  allow(e, t) {
    const a = this.ctx.currentTime,
      o = this.lastPlayed.get(e) ?? -10;
    return a - o < t ? !1 : (this.lastPlayed.set(e, a), !0);
  }
  playTone(e, t, a, o, s = "sine", c = 0, d = 0.004) {
    const r = this.ctx.currentTime + c,
      u = r + a,
      i = this.ctx.createOscillator(),
      h = this.ctx.createGain();
    ((i.type = s),
      i.frequency.setValueAtTime(Math.max(20, e), r),
      t !== e && i.frequency.exponentialRampToValueAtTime(Math.max(20, t), u),
      h.gain.setValueAtTime(1e-4, r),
      h.gain.linearRampToValueAtTime(o, r + Math.min(d, a * 0.4)),
      h.gain.exponentialRampToValueAtTime(1e-4, u),
      i.connect(h),
      h.connect(this.out),
      i.start(r),
      i.stop(u + 0.025));
  }
  playFilteredNoise(e, t, a, o, s, c, d = 0) {
    const r = this.ctx.currentTime + d,
      u = r + s,
      i = this.ctx.createBufferSource();
    i.buffer = this.noiseShort;
    const h = this.ctx.createBiquadFilter();
    ((h.type = e),
      h.Q.setValueAtTime(o, r),
      h.frequency.setValueAtTime(Math.max(80, t), r),
      a !== t && h.frequency.exponentialRampToValueAtTime(Math.max(80, a), u));
    const l = this.ctx.createGain();
    (l.gain.setValueAtTime(1e-4, r),
      l.gain.linearRampToValueAtTime(c, r + Math.min(0.012, s * 0.25)),
      l.gain.exponentialRampToValueAtTime(1e-4, u),
      i.connect(h),
      h.connect(l),
      l.connect(this.out),
      i.start(r),
      i.stop(u + 0.025));
  }
  playTouchTap(near, untouchable) {
    if (!this.allow("touch_tap", 0.045)) return;
    this.playTone(near ? 280 : 230, near ? 148 : 118, 0.068, near ? 0.24 : 0.18, "sine", 0, 0.002);
    this.playTone(near ? 560 : 440, near ? 740 : 520, 0.055, near ? 0.11 : 0.075, "triangle", 0.005, 0.002);
    this.playFilteredNoise("bandpass", 1100, 2600, 1.8, 0.042, near ? 0.095 : 0.065, 0);
    if (untouchable && near) {
      this.playTone(880, 1080, 0.07, 0.08, "sine", 0.016, 0.002);
    }
  }
  playTouchSwipe(speedRatio = 0.6) {
    if (!this.allow("touch_swipe", 0.165)) return;
    const g = Math.min(1, Math.max(0.35, speedRatio));
    this.playFilteredNoise("bandpass", 650, 2150, 2.0, 0.085, 0.078 * g, 0);
    this.playTone(340, 520, 0.065, 0.06 * g, "sine", 0.006, 0.004);
  }
  playTeaseLaugh(combo = 1) {
    if (!this.allow("tease_laugh", 0.11)) return;
    const base = R(76 + (combo % 5) * 2);
    // Cheeky bouncing "he-he~ / 略略略~" musical giggle
    this.playTone(base * 1.12, base * 0.94, 0.082, 0.21, "triangle", 0.012, 0.003);
    this.playTone(base * 1.26, base * 1.48, 0.115, 0.19, "sine", 0.082, 0.003);
    this.playTone(base * 2.0, base * 2.12, 0.095, 0.08, "sine", 0.086, 0.002);
  }
  playBaitStart() {
    if (!this.allow("bait_start", 0.35)) return;
    this.playTone(R(76), R(81), 0.15, 0.17, "sine", 0, 0.006);
    this.playTone(R(83), R(88), 0.19, 0.13, "sine", 0.075, 0.006);
    this.playTone(R(88) * 2, R(88) * 2, 0.14, 0.045, "sine", 0.085, 0.004);
  }
  playBaitPsych(combo = 1) {
    if (!this.allow("bait_psych", 0.15)) return;
    this.duck?.(0.66, 0.22);
    const root = R(79 + (combo % 4));
    // Playful comic boing + 3-note "骗你的~ 略略略!" bounce
    this.playTone(320, 980, 0.11, 0.28, "sine", 0, 0.002);
    this.playTone(root * 1.25, root * 0.95, 0.09, 0.22, "triangle", 0.035, 0.003);
    this.playTone(root * 1.0, root * 0.88, 0.085, 0.2, "triangle", 0.115, 0.003);
    this.playTone(root * 1.5, root * 1.72, 0.15, 0.22, "sine", 0.19, 0.003);
    this.playFilteredNoise("bandpass", 1800, 4400, 2.0, 0.08, 0.1, 0.005);
  }
  playDodgeClash(e, t, a, o, untouchable = !1, teased = !1) {
    if (!this.allow("dodge", 0.045)) return;
    this.duck?.(0.76, 0.14);
    const s = ls(t),
      c = a === 3 ? 1.22 : a === 2 ? 1.12 : 1;
    switch (
      (this.playTone(s * 0.52, s * 1.28, 0.105, 0.29 * c, "sine", 0, 0.002),
      this.playTone(s * 1, s * 0.84, 0.12, 0.15, "triangle", 0.014, 0.004),
      e)
    ) {
      case "whale":
        (this.playTone(
          300 + (t % 6) * 34,
          960 + (t % 5) * 78,
          0.135,
          0.22,
          "sine",
          0.008,
          0.005,
        ),
          this.playFilteredNoise(
            "bandpass",
            1700,
            4200,
            2.1,
            0.095,
            0.125,
            0.006,
          ));
        break;
      case "sunflower":
        (this.playFilteredNoise("bandpass", 920, 3100, 2.6, 0.13, 0.14, 0),
          this.playTone(s * 1.5, s * 1.52, 0.2, 0.135, "sine", 0.016, 0.004));
        break;
      case "seraph":
        (this.playTone(s * 2, s * 2, 0.26, 0.12, "sine", 0.008, 0.003),
          this.playTone(s * 3, s * 2.98, 0.15, 0.06, "sine", 0.012, 0.002),
          this.playFilteredNoise(
            "highpass",
            3000,
            5400,
            0.9,
            0.095,
            0.075,
            0.012,
          ));
        break;
      case "starcat":
        (this.playTone(s * 2.2, s * 0.78, 0.075, 0.16, "triangle", 0, 0.002),
          this.playTone(s * 2, s * 2.52, 0.15, 0.125, "sine", 0.018, 0.003));
        break;
    }
    (o || a >= 2) &&
      this.playTone(
        s * 2.5,
        s * 2.5,
        0.16,
        a === 3 ? 0.105 : 0.072,
        "sine",
        0.02,
        0.002,
      );
    if (teased || untouchable) {
      this.playTeaseLaugh(t);
    }
  }
  playDecoySpawn() {
    this.allow("decoy_spawn", 0.09) &&
      (this.playTone(520, 1340, 0.17, 0.14, "sine", 0, 0.005),
      this.playTone(1040, 1580, 0.18, 0.09, "triangle", 0.026, 0.004),
      this.playFilteredNoise("bandpass", 2500, 5400, 2.4, 0.11, 0.075, 0.01));
  }
  playDecoyPop() {
    this.allow("decoy_pop", 0.055) &&
      (this.duck?.(0.75, 0.14),
      this.playTone(260, 820, 0.09, 0.24, "sine", 0, 0.002),
      this.playTone(1240, 1720, 0.08, 0.11, "sine", 0.01, 0.002),
      this.playFilteredNoise("bandpass", 2100, 4600, 2, 0.06, 0.09, 0.005));
  }
  playDizzyEnter() {
    if (!this.allow("dizzy", 0.25)) return;
    this.duck?.(0.68, 0.45);
    const e = this.ctx.currentTime,
      t = 0.56,
      a = this.ctx.createOscillator(),
      o = this.ctx.createOscillator(),
      s = this.ctx.createGain(),
      c = this.ctx.createGain();
    ((a.type = "sine"),
      a.frequency.setValueAtTime(580, e),
      a.frequency.exponentialRampToValueAtTime(260, e + t),
      (o.type = "sine"),
      o.frequency.setValueAtTime(11.5, e),
      s.gain.setValueAtTime(34, e),
      s.gain.exponentialRampToValueAtTime(12, e + t),
      c.gain.setValueAtTime(1e-4, e),
      c.gain.linearRampToValueAtTime(0.26, e + 0.02),
      c.gain.setValueAtTime(0.23, e + t * 0.72),
      c.gain.exponentialRampToValueAtTime(1e-4, e + t),
      o.connect(s),
      s.connect(a.frequency),
      a.connect(c),
      c.connect(this.out),
      a.start(e),
      o.start(e),
      a.stop(e + t + 0.03),
      o.stop(e + t + 0.03),
      this.playTone(1046, 1175, 0.15, 0.09, "sine", 0.1, 0.004),
      this.playTone(1318, 1568, 0.15, 0.09, "sine", 0.24, 0.004),
      this.playTone(1175, 1396, 0.17, 0.09, "sine", 0.38, 0.004));
  }
  playShieldShatter() {
    if (!this.allow("shield_break", 0.12)) return;
    this.duck?.(0.65, 0.24);
    ([1840, 2490, 3120, 3890, 4630, 5410].forEach((t, a) => {
      const o = a * 0.014,
        s = 0.24 + (a % 3) * 0.07;
      this.playTone(
        t,
        t * (0.93 - (a % 2) * 0.04),
        s,
        0.105 - a * 0.008,
        "sine",
        o,
        0.001,
      );
    }),
      this.playFilteredNoise("bandpass", 4200, 1900, 1.4, 0.17, 0.22, 0),
      this.playTone(440, 115, 0.14, 0.2, "triangle", 0, 0.002));
  }
  playShieldRegen() {
    if (!this.allow("shield_regen", 0.2)) return;
    [79, 83, 86].forEach((t, a) => {
      const o = R(t);
      (this.playTone(o, o * 1.01, 0.28, 0.12, "sine", a * 0.065, 0.004),
        this.playTone(
          o * 2,
          o * 2,
          0.18,
          0.052,
          "sine",
          a * 0.065 + 0.008,
          0.003,
        ));
    });
  }
  playPatLanded(e, t, rushPats = 1) {
    if (!this.allow("pat", 0.042)) return;
    this.duck?.(0.7, 0.16);
    const stepIdx = Math.min(Tt.length - 1, 2 + ((Math.max(1, rushPats) - 1) % 8)),
      o = R(Tt[stepIdx] ?? 84);
    // 1. Plush pillowy pat transient (deep & tactile on phone speakers)
    this.playTone(245, 94, 0.088, 0.36, "sine", 0, 0.002);
    this.playTone(138, 72, 0.072, 0.18, "triangle", 0.004, 0.003);
    // 2. Soft tactile fur/hair stroke brush
    this.playFilteredNoise("bandpass", 780, 2250, 1.7, 0.072, 0.14, 0.002);
    // 3. Rising joyful chime chord
    this.playTone(o, o * 1.02, 0.21, 0.23, "sine", 0.008, 0.003);
    if (t >= 2) {
      this.playTone(o * 1.5, o * 1.52, 0.24, 0.15, "sine", 0.028, 0.003);
      this.playTone(o * 2, o * 2.02, 0.17, 0.075, "sine", 0.045, 0.003);
    }
    // 4. Cute happy purr / squeak trill
    const s = this.ctx.currentTime + 0.015,
      c = 0.13,
      d = this.ctx.createOscillator(),
      r = this.ctx.createBiquadFilter(),
      u = this.ctx.createGain(),
      i = 670 + (e % 6) * 55;
    ((d.type = "triangle"),
      d.frequency.setValueAtTime(i, s),
      d.frequency.exponentialRampToValueAtTime(i * 1.52, s + c * 0.45),
      d.frequency.exponentialRampToValueAtTime(i * 1.26, s + c),
      (r.type = "bandpass"),
      r.frequency.setValueAtTime(1650, s),
      r.frequency.exponentialRampToValueAtTime(2600, s + c),
      r.Q.setValueAtTime(2.6, s),
      u.gain.setValueAtTime(1e-4, s),
      u.gain.linearRampToValueAtTime(0.175, s + 0.014),
      u.gain.exponentialRampToValueAtTime(1e-4, s + c),
      d.connect(r),
      r.connect(u),
      u.connect(this.out),
      d.start(s),
      d.stop(s + c + 0.025));
  }
  playHeartRushStart() {
    this.allow("rush_start", 0.35) &&
      (this.duck?.(0.74, 0.35),
      os.forEach((e, t) => {
        const a = R(e),
          o = t * 0.032;
        (this.playTone(a, a, 0.46, 0.12 - t * 0.003, "sine", o, 0.004),
          t % 2 === 0 &&
            this.playTone(a * 2, a * 2, 0.24, 0.045, "sine", o + 0.006, 0.003));
      }));
  }
  playHeartRushEnd() {
    this.allow("rush_end", 0.25) &&
      (this.playTone(R(79), R(79), 0.26, 0.1, "sine", 0, 0.006),
      this.playTone(R(76), R(76), 0.3, 0.1, "sine", 0.08, 0.006),
      this.playTone(R(72), R(72), 0.42, 0.11, "sine", 0.16, 0.006));
  }
  playStageClear() {
    if (this.allow("clear", 0.5)) {
      this.duck?.(0.65, 0.7);
      for (const e of rs) {
        const t = R(e.midi);
        (this.playTone(t, t, e.dur, 0.17, "triangle", e.delay, 0.005),
          this.playTone(
            t * 2,
            t * 2,
            e.dur * 0.85,
            0.08,
            "sine",
            e.delay,
            0.004,
          ));
      }
      for (const e of [69, 72, 76, 79, 88]) {
        const t = R(e);
        this.playTone(t, t, 0.84, 0.068, "sine", 0.46, 0.012);
      }
    }
  }
  playUiClick(e) {
    if (e === "modal") {
      if (!this.allow("ui_modal", 0.045)) return;
      (this.playTone(R(72), R(72), 0.15, 0.11, "sine", 0, 0.004),
        this.playTone(R(79), R(79), 0.2, 0.125, "sine", 0.048, 0.004));
      return;
    }
    if (e === "mode") {
      if (!this.allow("ui_mode", 0.045)) return;
      (this.playTone(520, 780, 0.085, 0.16, "triangle", 0, 0.003),
        this.playTone(780, 1175, 0.12, 0.14, "sine", 0.055, 0.003));
      return;
    }
    if (e === "lang") {
      if (!this.allow("ui_lang", 0.04)) return;
      (this.playTone(620, 880, 0.08, 0.14, "sine", 0, 0.003),
        this.playTone(1240, 1340, 0.085, 0.06, "sine", 0.012, 0.002));
      return;
    }
    this.allow("ui_click", 0.03) &&
      (this.playTone(580, 780, 0.065, 0.16, "triangle", 0, 0.002),
      this.playTone(1160, 1200, 0.075, 0.065, "sine", 0.004, 0.002));
  }
  playStageStart() {
    this.allow("stage_start", 0.18) &&
      (this.playTone(R(72), R(72), 0.14, 0.11, "sine", 0, 0.004),
      this.playTone(R(79), R(79), 0.18, 0.125, "sine", 0.06, 0.004));
  }
}
const st = 0.3,
  Lt = 0.35,
  hs = 0.04;
class fs {
  constructor() {
    f(this, "ctx", null);
    f(this, "masterGain", null);
    f(this, "bgmBus", null);
    f(this, "bgmDuckGain", null);
    f(this, "bgmFilter", null);
    f(this, "bgmSparkle", null);
    f(this, "synth", null);
    f(this, "muted", !1);
    f(this, "suspended", !1);
    f(this, "disposed", !1);
    f(this, "resumePromise", null);
    f(this, "desiredStage", null);
    f(this, "lastMixKey", "");
    f(this, "heartRushActive", !1);
    f(this, "activeSlot", null);
    f(this, "fadingSlots", new Set());
    f(this, "rawBgmCache", new Map());
    f(this, "bufferCache", new Map());
    f(this, "inflightLoads", new Map());
    f(this, "loadFailures", new Map());
    f(this, "pendingEvents", []);
    f(this, "keepAliveEl", null);
    f(this, "keepAliveUri", "");
    f(this, "needsRebuild", !1);
    f(this, "lastClockCheckAt", 0);
    f(this, "lastKnownCtxTime", 0);
    f(this, "lastBackgroundAt", 0);
  }
  setupAudioSession(forceReset = !1) {
    try {
      const s = navigator?.audioSession;
      if (s && "type" in s) {
        if (forceReset && s.type === "playback") {
          s.type = "ambient";
        }
        if (s.type !== "playback") {
          s.type = "playback";
        }
      }
    } catch {}
  }
  ensureKeepAlive() {
    if (typeof window == "undefined" || this.keepAliveEl) return;
    try {
      if (!this.keepAliveUri) this.keepAliveUri = makeSilentKeepAliveWavUri();
      const el = new Audio(this.keepAliveUri);
      el.loop = !0;
      el.volume = 0.001;
      el.setAttribute("playsinline", "");
      el.setAttribute("webkit-playsinline", "");
      this.keepAliveEl = el;
    } catch {}
  }
  startKeepAlive(forceRestart = !1) {
    if (this.muted || this.suspended || this.disposed) return;
    this.ensureKeepAlive();
    const el = this.keepAliveEl;
    if (!el) return;
    try {
      if (forceRestart && !el.paused) el.pause();
      if (el.paused) {
        const p = el.play();
        if (p && typeof p.catch == "function") p.catch(() => {});
      }
    } catch {}
  }
  stopKeepAlive() {
    const el = this.keepAliveEl;
    if (!el) return;
    try {
      if (!el.paused) el.pause();
    } catch {}
  }
  isAudioClockFrozen(ctx) {
    if (!ctx || ctx.state !== "running") return !1;
    const now = performance.now();
    if (this.lastClockCheckAt === 0) {
      this.lastClockCheckAt = now;
      this.lastKnownCtxTime = ctx.currentTime;
      return !1;
    }
    if (now - this.lastClockCheckAt < 420) return !1;
    const delta = ctx.currentTime - this.lastKnownCtxTime;
    this.lastClockCheckAt = now;
    this.lastKnownCtxTime = ctx.currentTime;
    return delta <= 0.001;
  }
  teardownSlots() {
    const stopSlot = (slot) => {
      if (slot.stopTimer !== null) {
        window.clearTimeout(slot.stopTimer);
        slot.stopTimer = null;
      }
      try {
        slot.source.stop();
      } catch {}
      try {
        slot.source.disconnect();
        slot.gain.disconnect();
      } catch {}
    };
    if (this.activeSlot) {
      stopSlot(this.activeSlot);
      this.activeSlot = null;
    }
    for (const slot of this.fadingSlots) stopSlot(slot);
    this.fadingSlots.clear();
  }
  duckBgm(targetGain = 0.72, holdSec = 0.14) {
    const t = this.ctx,
      d = this.bgmDuckGain;
    if (!t || !d || t.state !== "running") return;
    const now = t.currentTime;
    try {
      d.gain.cancelScheduledValues(now);
      d.gain.setValueAtTime(d.gain.value, now);
      d.gain.linearRampToValueAtTime(targetGain, now + 0.015);
      d.gain.setTargetAtTime(1, now + holdSec, 0.085);
    } catch {}
  }
  initGraph(forceRebuild = !1) {
    if (this.disposed) return null;
    if (!forceRebuild && this.ctx) {
      const stName = String(this.ctx.state);
      if (stName !== "closed" && stName !== "interrupted") return this.ctx;
    }
    if (this.ctx) {
      const old = this.ctx;
      this.teardownSlots();
      this.bufferCache.clear();
      this.inflightLoads.clear();
      this.resumePromise = null;
      old.onstatechange = null;
      this.ctx = null;
      this.masterGain = null;
      this.bgmBus = null;
      this.bgmDuckGain = null;
      this.bgmFilter = null;
      this.bgmSparkle = null;
      this.synth = null;
      this.lastClockCheckAt = 0;
      this.lastKnownCtxTime = 0;
      try {
        old.state !== "closed" && old.close().catch(() => {});
      } catch {}
    }
    const e = window.AudioContext ?? window.webkitAudioContext;
    if (!e) return null;
    const t = new e(),
      a = t.createDynamicsCompressor();
    (a.threshold.setValueAtTime(-6, t.currentTime),
      a.knee.setValueAtTime(16, t.currentTime),
      a.ratio.setValueAtTime(2.4, t.currentTime),
      a.attack.setValueAtTime(0.005, t.currentTime),
      a.release.setValueAtTime(0.14, t.currentTime));
    const o = t.createGain();
    o.gain.setValueAtTime(this.muted ? 0 : 1, t.currentTime);
    const s = t.createBiquadFilter();
    ((s.type = "lowpass"),
      s.frequency.setValueAtTime(11500, t.currentTime),
      s.Q.setValueAtTime(0.65, t.currentTime));
    const c = t.createBiquadFilter();
    ((c.type = "highshelf"),
      c.frequency.setValueAtTime(3200, t.currentTime),
      c.gain.setValueAtTime(0, t.currentTime));
    const duckGain = t.createGain();
    duckGain.gain.setValueAtTime(1, t.currentTime);
    const d = t.createGain();
    d.gain.setValueAtTime(st, t.currentTime);
    const r = t.createGain();
    return (
      r.gain.setValueAtTime(1.25, t.currentTime),
      s.connect(c),
      c.connect(duckGain),
      duckGain.connect(d),
      d.connect(o),
      r.connect(o),
      o.connect(a),
      a.connect(t.destination),
      (t.onstatechange = () => {
        if (this.disposed || this.ctx !== t) return;
        const stNow = String(t.state);
        if (stNow === "interrupted" || stNow === "closed") {
          this.needsRebuild = !0;
          return;
        }
        if (stNow === "running" && !this.suspended) {
          this.lastClockCheckAt = 0;
          this.flushPendingEvents();
          if (this.desiredStage) {
            this.lastMixKey = "";
            this.ensureStageBgm(this.desiredStage);
          }
        }
      }),
      (this.ctx = t),
      (this.masterGain = o),
      (this.bgmBus = d),
      (this.bgmDuckGain = duckGain),
      (this.bgmFilter = s),
      (this.bgmSparkle = c),
      (this.synth = new ds(t, r, (g, h) => this.duckBgm(g, h))),
      (this.lastClockCheckAt = performance.now()),
      (this.lastKnownCtxTime = t.currentTime),
      t
    );
  }
  playSilentTick(ctx) {
    try {
      const tiny = ctx.createBuffer(1, 1, 22050),
        src = ctx.createBufferSource();
      src.buffer = tiny;
      src.connect(ctx.destination);
      src.start(0);
    } catch {}
  }
  unlock(forceHeal = !1) {
    if (this.disposed) return;
    let shouldRebuild = forceHeal || this.needsRebuild;
    if (!shouldRebuild && this.ctx) {
      const stNow = String(this.ctx.state);
      if (stNow === "interrupted" || stNow === "closed" || this.isAudioClockFrozen(this.ctx)) {
        shouldRebuild = !0;
      }
    }
    this.needsRebuild = !1;
    this.setupAudioSession(shouldRebuild);
    this.startKeepAlive(shouldRebuild);

    const e = this.initGraph(shouldRebuild);
    if (!e) return;
    this.playSilentTick(e);

    if (e.state === "running") {
      this.flushPendingEvents();
      this.desiredStage && this.ensureStageBgm(this.desiredStage);
      return;
    }
    if (!this.suspended && !this.resumePromise) {
      this.resumePromise = e
        .resume()
        .then(() => {
          if (this.disposed || this.ctx !== e) return;
          if (e.state === "running") {
            this.lastClockCheckAt = 0;
            this.flushPendingEvents();
            if (this.desiredStage) {
              this.lastMixKey = "";
              this.ensureStageBgm(this.desiredStage);
            }
          }
        })
        .catch(() => {
          this.needsRebuild = !0;
        })
        .finally(() => {
          this.resumePromise = null;
        });
    }
  }
  handleForegroundReturn() {
    if (this.disposed) return;
    this.suspended = !1;
    const awayMs = this.lastBackgroundAt ? Date.now() - this.lastBackgroundAt : 0;
    this.lastBackgroundAt = 0;
    // Rebuild proactively after returning from background to avoid silent zombie contexts on iOS/Android
    const stNow = this.ctx ? String(this.ctx.state) : "";
    const shouldRebuild =
      awayMs > 1200 ||
      this.needsRebuild ||
      stNow === "interrupted" ||
      stNow === "closed" ||
      this.isAudioClockFrozen(this.ctx);
    if (shouldRebuild) {
      this.needsRebuild = !0;
      this.unlock(!0);
    } else {
      this.unlock(!1);
    }
  }
  isUnlocked() {
    return this.ctx !== null && this.ctx.state === "running" && !this.needsRebuild;
  }
  setMuted(e) {
    if (e === this.muted) return;
    this.muted = e;
    if (e) {
      this.stopKeepAlive();
    } else {
      this.startKeepAlive(!1);
      if (this.needsRebuild || !this.ctx || this.ctx.state !== "running") {
        this.unlock(!0);
      }
    }
    const t = this.ctx,
      a = this.masterGain;
    if (!t || !a) return;
    const o = t.currentTime;
    (a.gain.cancelScheduledValues(o),
      a.gain.setValueAtTime(a.gain.value, o),
      a.gain.linearRampToValueAtTime(e ? 0 : 1, o + hs));
  }
  setSuspended(e) {
    if (e === this.suspended) return;
    this.suspended = e;
    if (e) {
      this.lastBackgroundAt = Date.now();
      this.stopKeepAlive();
      const t = this.ctx;
      if (t && t.state === "running") {
        t.suspend().catch(() => {});
      }
    } else {
      this.handleForegroundReturn();
    }
  }
  syncState(e) {
    if (this.disposed) return;
    this.desiredStage = e.stage;
    this.heartRushActive = e.heartRushActive;
    if (!this.ctx || this.ctx.state !== "running") return;
    if (this.isAudioClockFrozen(this.ctx)) {
      this.needsRebuild = !0;
      return;
    }
    this.ensureStageBgm(e.stage);
    const t = `${e.phase}|${e.heartRushActive ? 1 : 0}|${e.paused ? 1 : 0}|${e.mode}`;
    t !== this.lastMixKey && ((this.lastMixKey = t), this.applyMixState(e));
  }
  dispatchSynthEvent(e) {
    const a = this.synth;
    if (!a) return;
    switch (e.type) {
      case "STAGE_START":
        ((this.desiredStage = e.stage),
          this.ensureStageBgm(e.stage),
          a.playStageStart());
        break;
      case "TOUCH_TAP":
        a.playTouchTap(e.near, e.untouchable);
        break;
      case "TOUCH_SWIPE":
        a.playTouchSwipe(e.speedRatio);
        break;
      case "DODGE_CLASH":
        a.playDodgeClash(e.stage, e.combo, e.tier, e.blinked, e.untouchable, e.teased);
        break;
      case "BAIT_START":
        a.playBaitStart();
        break;
      case "BAIT_PSYCH":
        a.playBaitPsych(e.combo);
        break;
      case "DECOY_SPAWN":
        a.playDecoySpawn();
        break;
      case "DECOY_POP":
        a.playDecoyPop();
        break;
      case "DIZZY_ENTER":
        a.playDizzyEnter();
        break;
      case "SHIELD_SHATTER":
        a.playShieldShatter();
        break;
      case "SHIELD_REGEN":
        a.playShieldRegen();
        break;
      case "PAT_LANDED":
        a.playPatLanded(e.hearts, e.heartsAdded, e.rushPats);
        break;
      case "HEART_RUSH_START":
        a.playHeartRushStart();
        break;
      case "HEART_RUSH_END":
        a.playHeartRushEnd();
        break;
      case "STAGE_CLEAR":
        a.playStageClear();
        break;
      case "UI_CLICK":
        a.playUiClick(e.kind);
        break;
    }
  }
  flushPendingEvents() {
    if (!this.pendingEvents.length || this.muted || this.suspended) {
      this.pendingEvents.length = 0;
      return;
    }
    if (!this.ctx || !this.synth || this.ctx.state !== "running") return;
    const now = performance.now(),
      list = this.pendingEvents.splice(0);
    for (const item of list) {
      if (now - item.at <= 420) this.dispatchSynthEvent(item.event);
    }
  }
  onEvent(e) {
    if (this.disposed || this.muted || this.suspended) return;
    if (this.needsRebuild || (this.ctx && this.isAudioClockFrozen(this.ctx))) {
      this.unlock(!0);
    }
    const t = this.ctx,
      a = this.synth;
    if (!t || !a || t.state !== "running") {
      if (e.type !== "TOUCH_SWIPE") {
        this.pendingEvents.push({ event: e, at: performance.now() });
        if (this.pendingEvents.length > 6) this.pendingEvents.shift();
      }
      this.unlock(!1);
      return;
    }
    this.dispatchSynthEvent(e);
  }
  applyMixState(e) {
    const t = this.ctx,
      a = this.bgmFilter,
      o = this.bgmSparkle,
      s = this.bgmBus;
    if (!t || !a || !o || !s) return;
    const c = t.currentTime;
    let d = st,
      r = 11500,
      u = 0,
      i = e.mode === "untouchable" ? 1.03 : 1;
    (e.paused
      ? ((d = st * 0.28), (r = 1850), (u = -2), (i = 1))
      : e.heartRushActive
        ? ((d = st * 1.1), (r = 16e3), (u = 3.2), (i = 1.05))
        : e.phase === "dizzy"
          ? ((d = st * 0.65), (r = 5200), (u = -1), (i = 0.98))
          : e.phase === "clear" &&
            ((d = st * 0.72), (r = 12800), (u = 2), (i = 1)),
      s.gain.setTargetAtTime(d, c, 0.08),
      a.frequency.setTargetAtTime(r, c, 0.09),
      o.gain.setTargetAtTime(u, c, 0.09),
      this.activeSlot &&
        this.activeSlot.source.playbackRate.setTargetAtTime(i, c, 0.14));
  }
  recordLoadFailure(e) {
    const count = (this.loadFailures.get(e)?.count ?? 0) + 1,
      delayMs = Math.min(10000, 2000 * Math.pow(1.7, Math.min(count - 1, 4)));
    this.loadFailures.set(e, {
      count,
      nextRetryAtMs: Date.now() + delayMs,
    });
  }
  startLoad(e) {
    if (this.inflightLoads.has(e)) return;
    const t = this.ctx;
    if (!t || t.state === "closed") return;
    const a = (async () => {
      try {
        let raw = this.rawBgmCache.get(e);
        if (!raw) {
          const o = N[e].bgmAsset;
          if (o.startsWith("data:")) {
            const d = o.indexOf(","),
              r = d >= 0 ? o.slice(d + 1) : "",
              u = atob(r),
              i = new Uint8Array(u.length);
            for (let h = 0; h < u.length; h += 1) i[h] = u.charCodeAt(h);
            raw = i.buffer;
          } else {
            const d = await fetch(o);
            if (!d.ok) {
              this.recordLoadFailure(e);
              return;
            }
            raw = await d.arrayBuffer();
          }
          this.rawBgmCache.set(e, raw);
        }
        if (this.disposed || !this.ctx || this.ctx.state === "closed") return;
        const targetCtx = this.ctx;
        const c = await targetCtx.decodeAudioData(raw.slice(0));
        if (this.disposed || this.ctx !== targetCtx) return;
        (this.bufferCache.set(e, c),
          this.loadFailures.delete(e),
          this.desiredStage === e &&
            this.activeSlot?.stage !== e &&
            targetCtx.state === "running" &&
            this.startCrossfade(e, c));
      } catch {
        this.recordLoadFailure(e);
      } finally {
        this.inflightLoads.delete(e);
      }
    })();
    this.inflightLoads.set(e, a);
  }
  ensureStageBgm(e) {
    if (
      this.disposed ||
      !this.ctx ||
      !this.bgmFilter ||
      this.ctx.state !== "running" ||
      this.activeSlot?.stage === e
    )
      return;
    const t = this.bufferCache.get(e);
    if (t) {
      this.startCrossfade(e, t);
      return;
    }
    if (this.inflightLoads.has(e)) return;
    const a = this.loadFailures.get(e);
    (a && Date.now() < a.nextRetryAtMs) || this.startLoad(e);
  }
  startCrossfade(e, t) {
    const a = this.ctx,
      o = this.bgmFilter;
    if (!a || !o || this.disposed) return;
    const s = a.currentTime;
    if (this.activeSlot) {
      const r = this.activeSlot;
      ((this.activeSlot = null),
        this.fadingSlots.add(r),
        r.gain.gain.cancelScheduledValues(s),
        r.gain.gain.setValueAtTime(r.gain.gain.value, s),
        r.gain.gain.linearRampToValueAtTime(0, s + Lt),
        (r.stopTimer = window.setTimeout(
          () => {
            try {
              r.source.stop();
            } catch {}
            (r.source.disconnect(),
              r.gain.disconnect(),
              this.fadingSlots.delete(r));
          },
          Math.ceil((Lt + 0.08) * 1e3),
        )));
    }
    const c = a.createBufferSource();
    ((c.buffer = t),
      (c.loop = !0),
      this.heartRushActive && c.playbackRate.setValueAtTime(1.05, s));
    const d = a.createGain();
    (d.gain.setValueAtTime(1e-4, s),
      d.gain.linearRampToValueAtTime(1, s + Lt),
      c.connect(d),
      d.connect(o),
      c.start(s),
      (this.activeSlot = { stage: e, source: c, gain: d, stopTimer: null }));
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = !0;
    this.stopKeepAlive();
    this.teardownSlots();
    const t = this.ctx;
    (t && (t.onstatechange = null),
      (this.ctx = null),
      (this.masterGain = null),
      (this.bgmBus = null),
      (this.bgmDuckGain = null),
      (this.bgmFilter = null),
      (this.bgmSparkle = null),
      (this.synth = null),
      (this.resumePromise = null),
      (this.pendingEvents = []),
      this.inflightLoads.clear(),
      this.loadFailures.clear(),
      t && t.state !== "closed" && t.close().catch(() => {}));
  }
}
function ps() {
  return new fs();
}
function gs() {
  const n = document.getElementById("game-canvas"),
    e = document.getElementById("hud-root");
  if (!n || !e)
    throw new Error("Missing #game-canvas or #hud-root mount elements");
  const t = La(),
    a = ps(),
    haptics = new HapticsEngine(),
    o = Za(n),
    s = (l) => {
      (((l.type === "POINTER_INPUT" && l.kind === "down") ||
        l.type === "SELECT_STAGE" ||
        l.type === "SET_MODE" ||
        l.type === "TOGGLE_MODE" ||
        l.type === "TOGGLE_HAPTICS" ||
        l.type === "RETRY_STAGE" ||
        l.type === "NEXT_STAGE" ||
        l.type === "TOGGLE_BOOK" ||
        l.type === "TOGGLE_PAUSE" ||
        l.type === "TOGGLE_MUTE" ||
        l.type === "TOGGLE_LANG") &&
        a.unlock(!1),
        t.dispatch(l));
    },
    c = is(e, s);
  t.attachDebug?.(window);
  const d = () => {
    const l = Math.min(window.devicePixelRatio || 1, 3);
    t.dispatch({
      type: "RESIZE",
      vw: window.innerWidth,
      vh: window.innerHeight,
      dpr: l,
    });
  };
  (d(),
    window.addEventListener("resize", d),
    window.addEventListener("orientationchange", () => setTimeout(d, 60)));
  const r = (l, y) => {
    if (y === "down" && n.setPointerCapture)
      try {
        n.setPointerCapture(l.pointerId);
      } catch {}
    s({
      type: "POINTER_INPUT",
      pointerId: l.pointerId ?? 0,
      clientX: l.clientX,
      clientY: l.clientY,
      kind: y,
      isTouch: l.pointerType === "touch" || l.pointerType === "pen",
    });
  };
  (n.addEventListener("pointerdown", (l) => {
    (l.preventDefault(), r(l, "down"));
  }),
    n.addEventListener("pointermove", (l) => {
      if (l.pointerType === "touch" || l.pointerType === "pen") l.preventDefault();
      r(l, "move");
    }),
    n.addEventListener("pointerup", (l) => {
      r(l, "up");
    }),
    n.addEventListener("pointercancel", (l) => {
      r(l, "leave");
    }),
    n.addEventListener("pointerleave", (l) => {
      r(l, "leave");
    }),
    n.addEventListener(
      "touchend",
      (l) => {
        if (l.touches && l.touches.length === 0) {
          s({
            type: "POINTER_INPUT",
            pointerId: 0,
            clientX: 0,
            clientY: 0,
            kind: "leave",
            isTouch: !0,
          });
        }
      },
      { passive: !0 },
    ),
    n.addEventListener(
      "touchcancel",
      (l) => {
        if (!l.touches || l.touches.length === 0) {
          s({
            type: "POINTER_INPUT",
            pointerId: 0,
            clientX: 0,
            clientY: 0,
            kind: "leave",
            isTouch: !0,
          });
        }
      },
      { passive: !0 },
    ),
    n.addEventListener("contextmenu", (l) => l.preventDefault()));
  const u = () => {
    a.unlock(!1);
    a.isUnlocked() &&
      t.dispatch({ type: "SET_AUDIO_UNLOCKED", unlocked: !0 });
  };
  (document.addEventListener("pointerdown", u, { passive: !0, capture: !0 }),
    document.addEventListener("touchstart", u, { passive: !0, capture: !0 }),
    document.addEventListener("touchend", u, { passive: !0, capture: !0 }),
    document.addEventListener("click", u, { passive: !0, capture: !0 }),
    document.addEventListener("visibilitychange", () => {
      const l = document.hidden;
      a.setSuspended(l);
      haptics.setSuspended(l);
      if (l) {
        const y = t.getSnapshot();
        y.modal === "none" &&
          !y.paused &&
          y.phase !== "clear" &&
          t.dispatch({ type: "TOGGLE_PAUSE", paused: !0 });
      }
    }),
    window.addEventListener("pagehide", () => {
      a.setSuspended(!0);
      haptics.setSuspended(!0);
    }),
    window.addEventListener("pageshow", () => {
      a.handleForegroundReturn();
      haptics.setSuspended(!1);
    }),
    window.addEventListener("focus", () => {
      if (!document.hidden) {
        a.handleForegroundReturn();
        haptics.setSuspended(!1);
      }
    }),
    o
      .preload((l) => {
        t.dispatch({ type: "SET_LOADING_PROGRESS", progress: l });
      })
      .catch((l) => {
        console.error("[vfx] preload error:", l);
      }));
  let i = performance.now();
  const h = (l) => {
    const y = Math.min(0.05, Math.max(0.001, (l - i) / 1e3));
    i = l;
    let S = t.tick(y);
    const M = a.isUnlocked();
    S.audioUnlocked !== M &&
      (t.dispatch({ type: "SET_AUDIO_UNLOCKED", unlocked: M }),
      (S = t.getSnapshot()));
    const T = t.drainEvents();
    (a.setMuted(S.muted),
      haptics.setEnabled(S.hapticsEnabled),
      a.syncState(S));
    for (const V of T) {
      o.onEvent(V, S);
      c.onEvent(V);
      a.onEvent(V);
      haptics.onEvent(V);
    }
    (o.render(S, y), c.sync(S), requestAnimationFrame(h));
  };
  requestAnimationFrame(h);
}
gs();
