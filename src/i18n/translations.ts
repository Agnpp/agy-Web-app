import type { SoundPackId } from '../game/audio';

export type LocaleCode = 'zh-CN' | 'zh-TW' | 'en' | 'ja' | 'ko' | 'es';

export interface LocaleMeta {
  code: LocaleCode;
  label: string;
  shortLabel: string;
}

export const LOCALES: readonly LocaleMeta[] = [
  { code: 'zh-CN', label: '简体中文', shortLabel: '简中' },
  { code: 'zh-TW', label: '繁體中文', shortLabel: '繁中' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'ja', label: '日本語', shortLabel: '日本語' },
  { code: 'ko', label: '한국어', shortLabel: '한국어' },
  { code: 'es', label: 'Español', shortLabel: 'ES' }
] as const;

export interface TranslationPack {
  appTitle: string;
  appSubtitle: string;
  backHome: string;
  score: string;
  best: string;
  next: string;
  swap: string;
  swirl: string;
  tideCharging: string;
  tideReady: string;
  restart: string;
  lineupBtn: string;
  guide: string;
  leaderboard: string;
  soundOn: string;
  soundOff: string;
  dragHint: string;
  dangerWarning: string;
  ultimateToast: string;
  doubleUltimateToast: string;
  comboPraise: [string, string, string, string];
  lineup: {
    title: string;
    subtitle: string;
    variantBadge: string;
    lv1Pose: string;
    midPose: string;
    lv12Pose: string;
    shuffle: string;
    reverse: string;
    reset: string;
    tapTwoHint: string;
    tapTargetHint: string;
    applyBtn: string;
    appliedToast: string;
  };
  gameOver: {
    title: string;
    newBest: string;
    finalScore: string;
    highestLevel: string;
    ultimates: string;
    maxCombo: string;
    merges: string;
    savedCloud: string;
    savedLocal: string;
    savingCloud: string;
    yourRank: string;
    nicknamePrompt: string;
    playAgain: string;
    viewLeaderboard: string;
  };
  board: {
    title: string;
    globalTab: string;
    myHistoryTab: string;
    loading: string;
    emptyGlobal: string;
    emptyHistory: string;
    you: string;
    editNickname: string;
    nicknamePlaceholder: string;
    save: string;
    cancel: string;
    saved: string;
    refresh: string;
    gamesUnit: string;
    comboLabel: string;
    mergesLabel: string;
    close: string;
  };
  evolution: {
    title: string;
    subtitle: string;
    tip1: string;
    tip2: string;
    tip3: string;
    tip4: string;
    customizeBtn: string;
    gotIt: string;
    pointsSuffix: string;
  };
  errors: {
    saveFailed: string;
    nicknameInvalid: string;
  };
}

export const TRANSLATIONS: Record<LocaleCode, TranslationPack> = {
  'zh-CN': {
    appTitle: 'FatFish Pop Pop',
    appSubtitle: 'AI娘 12 级自由合成',
    backHome: '返回 FatFish 主页',
    score: '当前得分',
    best: '最高纪录',
    next: '下一个',
    swap: '换位',
    swirl: 'Pop旋涡',
    tideCharging: '能量充能',
    tideReady: '旋涡就绪',
    restart: '重开',
    lineupBtn: '12级阵容',
    guide: '图鉴',
    leaderboard: '排行榜',
    soundOn: '开启音效',
    soundOff: '静音',
    dragHint: '左右拖动瞄准，松手投入 AI 娘',
    dangerWarning: '快要溢出警戒线啦！',
    ultimateToast: '👑 Lv.12 终极觉醒诞生！+120',
    doubleUltimateToast: '✨ 双 Lv.12 超级 Pop Pop 爆发！+360',
    comboPraise: ['连击！', '超萌！', '狂热！', '传说级连消！'],
    lineup: {
      title: '自定义 12 级 AI 娘阵容',
      subtitle: '12 位 AI 娘可任意编排到 Lv.1～Lv.12，放到第 1 级自动切换初始萌态，放到第 12 级解锁终极觉醒！',
      variantBadge: '36 / 144 动作图已上线',
      lv1Pose: 'Lv.1 初始动作',
      midPose: 'Lv.2–11 原图',
      lv12Pose: 'Lv.12 终极觉醒',
      shuffle: '随机打乱',
      reverse: '一键倒序',
      reset: '默认顺序',
      tapTwoHint: '轻点任意两个槽位即可互换位置，同时预览她的 3 种动作表情。',
      tapTargetHint: '已选中 Lv.{lv}，请再点另一个槽位完成互换！',
      applyBtn: '应用新阵容',
      appliedToast: '✨ 12 级 AI 娘新阵容已生效！'
    },
    gameOver: {
      title: '本局结束',
      newBest: '刷新个人最高分！',
      finalScore: '最终得分',
      highestLevel: '最高进化',
      ultimates: 'Lv.12 觉醒',
      maxCombo: '最高连击',
      merges: '合成次数',
      savedCloud: '已自动记入排行榜',
      savedLocal: '已保存到本地记录',
      savingCloud: '正在记录成绩...',
      yourRank: '全球排名',
      nicknamePrompt: '榜单显示昵称（免登录随时可改）',
      playAgain: '再来一局',
      viewLeaderboard: '排行榜'
    },
    board: {
      title: 'Pop Pop 排行榜',
      globalTab: '全球 Top 50',
      myHistoryTab: '我的战绩',
      loading: '正在加载榜单...',
      emptyGlobal: '暂时还没有上榜玩家，快来抢占榜首！',
      emptyHistory: '还没有对局记录，玩完一局就会自动保存在这里！',
      you: '我',
      editNickname: '改昵称',
      nicknamePlaceholder: '输入你的昵称（1-24字）',
      save: '保存',
      cancel: '取消',
      saved: '已改名',
      refresh: '刷新',
      gamesUnit: '局',
      comboLabel: '连击',
      mergesLabel: '合成',
      close: '关闭'
    },
    evolution: {
      title: '当前 12 级进化路线',
      subtitle: '每位 AI 娘在 Lv.1、Lv.2–11、Lv.12 都有专属外观与动态效果！',
      tip1: '单指按住屏幕左右滑动瞄准，松手投入合成槽中。',
      tip2: '点顶部「阵容」按钮，可把任意喜欢的 AI 娘设为 Lv.1 萌芽或 Lv.12 终极 Boss！',
      tip3: '每次投放前可用「换位」微调顺序，合成充能满 100% 释放「Pop 旋涡」卷飞重排触发连消。',
      tip4: '两位 Lv.12 终极 AI 娘相遇将触发 +360 超级爆发！',
      customizeBtn: '去调整阵容',
      gotIt: '继续',
      pointsSuffix: '分'
    },
    errors: {
      saveFailed: '同步失败，请稍后重试。',
      nicknameInvalid: '请输入 1 到 24 个字符的有效昵称。'
    }
  },
  'zh-TW': {
    appTitle: 'FatFish Pop Pop',
    appSubtitle: 'AI娘 12 級自由合成',
    backHome: '返回 FatFish 主頁',
    score: '目前分數',
    best: '最高紀錄',
    next: '下一個',
    swap: '換位',
    swirl: 'Pop旋渦',
    tideCharging: '能量充能',
    tideReady: '旋渦就緒',
    restart: '重來',
    lineupBtn: '12級陣容',
    guide: '圖鑑',
    leaderboard: '排行榜',
    soundOn: '開啟音效',
    soundOff: '靜音',
    dragHint: '左右拖曳瞄準，放開投入 AI 娘',
    dangerWarning: '快要滿出警戒線啦！',
    ultimateToast: '👑 Lv.12 終極覺醒誕生！+120',
    doubleUltimateToast: '✨ 雙 Lv.12 超級 Pop Pop 爆發！+360',
    comboPraise: ['連擊！', '超萌！', '狂熱！', '傳說級連鎖！'],
    lineup: {
      title: '自訂 12 級 AI 娘陣容',
      subtitle: '12 位 AI 娘可任意排入 Lv.1～Lv.12，放第 1 級切換初始萌態，放第 12 級解鎖終極覺醒！',
      variantBadge: '36 / 144 動作圖已上線',
      lv1Pose: 'Lv.1 初始動作',
      midPose: 'Lv.2–11 原圖',
      lv12Pose: 'Lv.12 終極覺醒',
      shuffle: '隨機打亂',
      reverse: '一鍵倒序',
      reset: '預設順序',
      tapTwoHint: '點選任意兩個槽位即可互換位置，並預覽她的 3 種表情動作。',
      tapTargetHint: '已選取 Lv.{lv}，請再點另一個槽位完成互換！',
      applyBtn: '套用新陣容',
      appliedToast: '✨ 12 級 AI 娘新陣容已生效！'
    },
    gameOver: {
      title: '本局結束',
      newBest: '刷新個人最高分！',
      finalScore: '最終分數',
      highestLevel: '最高進化',
      ultimates: 'Lv.12 覺醒',
      maxCombo: '最高連擊',
      merges: '合成次數',
      savedCloud: '已自動記入排行榜',
      savedLocal: '已儲存至本地紀錄',
      savingCloud: '正在記錄成績...',
      yourRank: '全球排名',
      nicknamePrompt: '榜單顯示暱稱（免登入隨時可改）',
      playAgain: '再玩一局',
      viewLeaderboard: '排行榜'
    },
    board: {
      title: 'Pop Pop 排行榜',
      globalTab: '全球 Top 50',
      myHistoryTab: '我的戰績',
      loading: '載入榜單中...',
      emptyGlobal: '目前還沒有上榜玩家，快來搶下第一名！',
      emptyHistory: '還沒有對局紀錄，完成一局就會自動保存在這裡！',
      you: '我',
      editNickname: '改暱稱',
      nicknamePlaceholder: '輸入你的暱稱（1-24字）',
      save: '儲存',
      cancel: '取消',
      saved: '已改名',
      refresh: '重新整理',
      gamesUnit: '局',
      comboLabel: '連擊',
      mergesLabel: '合成',
      close: '關閉'
    },
    evolution: {
      title: '目前 12 級進化路線',
      subtitle: '每位 AI 娘在 Lv.1、Lv.2–11、Lv.12 都有專屬外觀與動態效果！',
      tip1: '單指按住螢幕左右滑動瞄準，放手投入合成槽中。',
      tip2: '點頂部「陣容」按鈕，自由安排喜愛的 AI 娘擔任 Lv.1 或 Lv.12 終極 Boss！',
      tip3: '每次投放前可用「換位」調整順序，充能滿 100% 釋放「Pop 旋渦」捲飛重排觸發連消。',
      tip4: '兩位 Lv.12 終極 AI 娘相遇將觸發 +360 超級爆發！',
      customizeBtn: '去調整陣容',
      gotIt: '繼續',
      pointsSuffix: '分'
    },
    errors: {
      saveFailed: '同步失敗，請稍後再試。',
      nicknameInvalid: '請輸入 1 到 24 個字元的有效暱稱。'
    }
  },
  en: {
    appTitle: 'FatFish Pop Pop',
    appSubtitle: '12-Tier AI-Girl Merge',
    backHome: 'Back to FatFish Home',
    score: 'Score',
    best: 'Best',
    next: 'Next',
    swap: 'Swap',
    swirl: 'Pop Swirl',
    tideCharging: 'Pop Energy',
    tideReady: 'Swirl Ready!',
    restart: 'Restart',
    lineupBtn: 'Lineup',
    guide: 'Guide',
    leaderboard: 'Ranks',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    dragHint: 'Drag to aim, release to drop',
    dangerWarning: 'Watch the top line!',
    ultimateToast: '👑 LV.12 ULTIMATE AWAKENED! +120',
    doubleUltimateToast: '✨ DOUBLE LV.12 POP POP BLAST! +360',
    comboPraise: ['Pop!', 'Sweet!', 'Hyper!', 'LEGENDARY!'],
    lineup: {
      title: 'Custom 12-Level Lineup',
      subtitle: 'Assign any of the 12 AI-Girls to Lv.1–Lv.12! Lv.1 unlocks her cloud-peek pose and Lv.12 unlocks her starry-crown form.',
      variantBadge: '36 / 144 Pose Variants Live',
      lv1Pose: 'Lv.1 Initial',
      midPose: 'Lv.2–11 Original',
      lv12Pose: 'Lv.12 Ultimate',
      shuffle: 'Shuffle',
      reverse: 'Reverse',
      reset: 'Default',
      tapTwoHint: 'Tap any two slots to swap them, and preview all 3 poses of each AI-Girl above.',
      tapTargetHint: 'Selected Lv.{lv} — tap another slot to swap!',
      applyBtn: 'Apply Lineup',
      appliedToast: '✨ Custom 12-level lineup applied!'
    },
    gameOver: {
      title: 'Stage Clear',
      newBest: 'New Personal Best!',
      finalScore: 'Final Score',
      highestLevel: 'Top Tier',
      ultimates: 'Lv.12 Bosses',
      maxCombo: 'Max Combo',
      merges: 'Merges',
      savedCloud: 'Saved to Leaderboard',
      savedLocal: 'Saved Locally',
      savingCloud: 'Saving your score...',
      yourRank: 'Rank',
      nicknamePrompt: 'Your display name (no login needed)',
      playAgain: 'Play Again',
      viewLeaderboard: 'Leaderboard'
    },
    board: {
      title: 'Pop Pop Leaderboard',
      globalTab: 'Global Top 50',
      myHistoryTab: 'My History',
      loading: 'Loading rankings...',
      emptyGlobal: 'No scores yet — claim the #1 spot!',
      emptyHistory: 'No runs yet. Finish a game and it will be recorded automatically!',
      you: 'You',
      editNickname: 'Rename',
      nicknamePlaceholder: 'Your nickname (1-24 chars)',
      save: 'Save',
      cancel: 'Cancel',
      saved: 'Saved',
      refresh: 'Refresh',
      gamesUnit: 'runs',
      comboLabel: 'Combo',
      mergesLabel: 'Merges',
      close: 'Close'
    },
    evolution: {
      title: '12-Level Evolution Ladder',
      subtitle: 'Every AI-Girl has custom Lv.1 baby & Lv.12 ultimate art plus her original sticker form!',
      tip1: 'Slide one finger to aim and release to drop into the arena.',
      tip2: 'Open Lineup to place any AI-Girl in any Lv.1–Lv.12 slot—poses switch automatically!',
      tip3: 'Use Swap before dropping and trigger Pop Swirl at 100% energy to toss & reshuffle the pile.',
      tip4: 'Merge two Lv.12 Ultimates for a +360 Pop Pop Supernova blast!',
      customizeBtn: 'Edit Lineup',
      gotIt: 'Play',
      pointsSuffix: 'pts'
    },
    errors: {
      saveFailed: 'Could not sync right now. Please try again.',
      nicknameInvalid: 'Please enter a nickname between 1 and 24 characters.'
    }
  },
  ja: {
    appTitle: 'FatFish Pop Pop',
    appSubtitle: 'AI娘12段階カスタム合体',
    backHome: 'FatFish ホームに戻る',
    score: 'スコア',
    best: 'ベスト',
    next: 'ネクスト',
    swap: '入替',
    swirl: 'Pop渦',
    tideCharging: 'エネルギー',
    tideReady: '渦チャージ完了',
    restart: 'やり直す',
    lineupBtn: '編成',
    guide: '図鑑',
    leaderboard: 'ランキング',
    soundOn: '音あり',
    soundOff: 'ミュート',
    dragHint: '左右にスライドして狙い、離して落とす',
    dangerWarning: 'ライン注意！',
    ultimateToast: '👑 Lv.12 究極覚醒！+120',
    doubleUltimateToast: '✨ ダブルLv.12 スーパー爆発！+360',
    comboPraise: ['コンボ！', 'かわいい！', 'フィーバー！', '伝説級連鎖！'],
    lineup: {
      title: '12段階 AI娘カスタム編成',
      subtitle: '12人のAI娘をLv.1〜Lv.12のどこにでも配置可能！Lv.1で初期ポーズ、Lv.12で究極覚醒イラストに変化します。',
      variantBadge: '36 / 144 バリアント収録',
      lv1Pose: 'Lv.1 初期ポーズ',
      midPose: 'Lv.2–11 原画',
      lv12Pose: 'Lv.12 究極覚醒',
      shuffle: 'シャッフル',
      reverse: '逆順',
      reset: '初期編成',
      tapTwoHint: '2つの枠をタップして入れ替え！選んだAI娘の3ポーズを上で確認できます。',
      tapTargetHint: 'Lv.{lv}を選択中 — 入れ替え先をタップ！',
      applyBtn: 'この編成で遊ぶ',
      appliedToast: '✨ 新しい12段階編成を適用しました！'
    },
    gameOver: {
      title: 'ゲームオーバー',
      newBest: '自己ベスト更新！',
      finalScore: '最終スコア',
      highestLevel: '最高レベル',
      ultimates: 'Lv.12 覚醒',
      maxCombo: '最大コンボ',
      merges: '合体回数',
      savedCloud: 'ランキングに自動記録しました',
      savedLocal: 'ローカルに保存しました',
      savingCloud: 'スコアを記録中...',
      yourRank: '順位',
      nicknamePrompt: 'ランキング表示名（ログイン不要・変更可）',
      playAgain: 'もう一度遊ぶ',
      viewLeaderboard: 'ランキング'
    },
    board: {
      title: 'Pop Pop ランキング',
      globalTab: '世界トップ50',
      myHistoryTab: 'マイ履歴',
      loading: '読み込み中...',
      emptyGlobal: 'まだ記録がありません。最初の1位を目指そう！',
      emptyHistory: 'まだプレイ履歴がありません。1プレイ後に自動記録されます！',
      you: 'あなた',
      editNickname: '名前変更',
      nicknamePlaceholder: 'ニックネーム (1〜24文字)',
      save: '保存',
      cancel: 'キャンセル',
      saved: '更新完了',
      refresh: '更新',
      gamesUnit: '回',
      comboLabel: 'コンボ',
      mergesLabel: '合体',
      close: '閉じる'
    },
    evolution: {
      title: '現在の12段階進化ルート',
      subtitle: '各AI娘にLv.1初期・Lv.2〜11原画・Lv.12究極の専用ビジュアルを用意！',
      tip1: '指1本で左右にスライドして狙い、離して落とします。',
      tip2: '「編成」から好きなAI娘をLv.1やLv.12ボスに自由設定できます！',
      tip3: '「入替」と100%で発動できる「Pop渦」で大きくシャッフル＆大連鎖を狙おう。',
      tip4: 'Lv.12同士を合体させると+360点のスーパー爆発！',
      customizeBtn: '編成を変更',
      gotIt: '戻る',
      pointsSuffix: '点'
    },
    errors: {
      saveFailed: '同期できませんでした。もう一度お試しください。',
      nicknameInvalid: '1〜24文字のニックネームを入力してください。'
    }
  },
  ko: {
    appTitle: 'FatFish Pop Pop',
    appSubtitle: 'AI소녀 12단계 커스텀 합체',
    backHome: 'FatFish 홈으로',
    score: '점수',
    best: '최고 기록',
    next: '다음',
    swap: '교체',
    swirl: 'Pop회오리',
    tideCharging: '에너지 충전',
    tideReady: '회오리 준비됨',
    restart: '다시하기',
    lineupBtn: '라인업',
    guide: '도감',
    leaderboard: '랭킹',
    soundOn: '소리 켜짐',
    soundOff: '음소거',
    dragHint: '좌우로 드래그해 조준하고 손을 떼세요',
    dangerWarning: '경계선 주의!',
    ultimateToast: '👑 Lv.12 궁극 각성 탄생! +120',
    doubleUltimateToast: '✨ 더블 Lv.12 슈퍼 팝팝 폭발! +360',
    comboPraise: ['콤보!', '귀여워!', '피버!', '전설의 연쇄!'],
    lineup: {
      title: '12단계 AI소녀 커스텀 라인업',
      subtitle: '12명의 AI소녀를 Lv.1~Lv.12 원하는 자리에 자유롭게 배치하세요! Lv.1과 Lv.12 전용 모션이 자동 적용됩니다.',
      variantBadge: '36 / 144 모션 에셋 적용',
      lv1Pose: 'Lv.1 초기 모션',
      midPose: 'Lv.2–11 원화',
      lv12Pose: 'Lv.12 궁극 각성',
      shuffle: '랜덤 섞기',
      reverse: '역순 정렬',
      reset: '기본 순서',
      tapTwoHint: '두 슬롯을 차례로 탭하면 위치가 바뀌며 위에서 3종 모션을 미리 볼 수 있어요.',
      tapTargetHint: 'Lv.{lv} 선택됨 — 바꿀 슬롯을 탭하세요!',
      applyBtn: '라인업 적용',
      appliedToast: '✨ 새 12단계 라인업이 적용되었습니다!'
    },
    gameOver: {
      title: '게임 오버',
      newBest: '최고 기록 경신!',
      finalScore: '최종 점수',
      highestLevel: '최고 레벨',
      ultimates: 'Lv.12 각성',
      maxCombo: '최대 콤보',
      merges: '합체 횟수',
      savedCloud: '랭킹에 자동 기록됨',
      savedLocal: '로컬에 저장됨',
      savingCloud: '점수 기록 중...',
      yourRank: '순위',
      nicknamePrompt: '랭킹 표시 닉네임 (로그인 불필요)',
      playAgain: '다시 플레이',
      viewLeaderboard: '랭킹 보기'
    },
    board: {
      title: 'Pop Pop 랭킹',
      globalTab: '글로벌 Top 50',
      myHistoryTab: '내 기록',
      loading: '랭킹 불러오는 중...',
      emptyGlobal: '아직 등록된 기록이 없어요. 첫 1위의 주인공이 되어보세요!',
      emptyHistory: '아직 기록이 없어요. 한 판 플레이하면 자동 저장됩니다!',
      you: '나',
      editNickname: '닉네임 변경',
      nicknamePlaceholder: '닉네임 입력 (1~24자)',
      save: '저장',
      cancel: '취소',
      saved: '저장됨',
      refresh: '새로고침',
      gamesUnit: '판',
      comboLabel: '콤보',
      mergesLabel: '합체',
      close: '닫기'
    },
    evolution: {
      title: '현재 12단계 진화표',
      subtitle: '모든 AI소녀는 Lv.1 초기·원화·Lv.12 궁극 각성 전용 비주얼을 가지고 있어요!',
      tip1: '한 손가락으로 좌우 드래그해 조준하고 손을 떼면 떨어집니다.',
      tip2: '라인업 편집에서 원하는 AI소녀를 Lv.1이나 Lv.12 최종 보스로 자유롭게 설정하세요!',
      tip3: '「교체」와 100% 충전되는 「Pop회오리」로 뒤섞어 연쇄 콤보를 노려보세요.',
      tip4: 'Lv.12 궁극 AI소녀 둘이 만나면 +360 슈퍼 폭발이 일어납니다!',
      customizeBtn: '라인업 변경',
      gotIt: '계속',
      pointsSuffix: '점'
    },
    errors: {
      saveFailed: '동기화에 실패했습니다. 다시 시도해 주세요.',
      nicknameInvalid: '1~24자의 닉네임을 입력해 주세요.'
    }
  },
  es: {
    appTitle: 'FatFish Pop Pop',
    appSubtitle: 'Fusión 12 Niveles AI-Girls',
    backHome: 'Volver a FatFish',
    score: 'Puntos',
    best: 'Récord',
    next: 'Sig.',
    swap: 'Cambiar',
    swirl: 'Pop Giro',
    tideCharging: 'Energía Pop',
    tideReady: '¡Giro listo!',
    restart: 'Reiniciar',
    lineupBtn: 'Equipo',
    guide: 'Guía',
    leaderboard: 'Ranking',
    soundOn: 'Sonido',
    soundOff: 'Silencio',
    dragHint: 'Desliza para apuntar y suelta para lanzar',
    dangerWarning: '¡Cuidado con la línea!',
    ultimateToast: '👑 ¡LV.12 DESPERTAR FINAL! +120',
    doubleUltimateToast: '✨ ¡DOBLE LV.12 POP POP! +360',
    comboPraise: ['¡Pop!', '¡Genial!', '¡Fiebre!', '¡LEYENDA!'],
    lineup: {
      title: 'Orden de 12 Niveles',
      subtitle: 'Coloca a cualquiera de las 12 AI-Girls en Lv.1–Lv.12. Lv.1 usa su pose inicial y Lv.12 su despertar definitivo.',
      variantBadge: '36 / 144 Poses Activas',
      lv1Pose: 'Lv.1 Inicial',
      midPose: 'Lv.2–11 Original',
      lv12Pose: 'Lv.12 Final',
      shuffle: 'Mezclar',
      reverse: 'Invertir',
      reset: 'Por defecto',
      tapTwoHint: 'Toca dos casillas para intercambiarlas y ver arriba sus 3 poses.',
      tapTargetHint: 'Lv.{lv} elegido — ¡toca otra casilla para cambiar!',
      applyBtn: 'Aplicar orden',
      appliedToast: '✨ ¡Nuevo orden de 12 niveles aplicado!'
    },
    gameOver: {
      title: 'Fin de partida',
      newBest: '¡Nuevo récord personal!',
      finalScore: 'Puntuación final',
      highestLevel: 'Nivel máx.',
      ultimates: 'Lv.12 Final',
      maxCombo: 'Combo máx.',
      merges: 'Fusiones',
      savedCloud: 'Guardado en el Ranking',
      savedLocal: 'Guardado localmente',
      savingCloud: 'Guardando puntuación...',
      yourRank: 'Posición',
      nicknamePrompt: 'Tu apodo (sin registro, cámbialo cuando quieras)',
      playAgain: 'Jugar otra vez',
      viewLeaderboard: 'Ranking'
    },
    board: {
      title: 'Ranking Pop Pop',
      globalTab: 'Top 50 Global',
      myHistoryTab: 'Mi Historial',
      loading: 'Cargando ranking...',
      emptyGlobal: 'Aún no hay puntuaciones. ¡Sé el número 1!',
      emptyHistory: 'Todavía no tienes partidas. ¡Juega una y se guardará automáticamente!',
      you: 'Tú',
      editNickname: 'Cambiar apodo',
      nicknamePlaceholder: 'Tu apodo (1-24 caracteres)',
      save: 'Guardar',
      cancel: 'Cancelar',
      saved: 'Guardado',
      refresh: 'Actualizar',
      gamesUnit: 'partidas',
      comboLabel: 'Combo',
      mergesLabel: 'Fusiones',
      close: 'Cerrar'
    },
    evolution: {
      title: 'Ruta de 12 Niveles',
      subtitle: '¡Cada AI-Girl tiene pose inicial Lv.1, arte original y forma definitiva Lv.12!',
      tip1: 'Desliza con un dedo para apuntar y suelta para lanzar.',
      tip2: 'Abre Equipo para colocar a cualquier AI-Girl en cualquier nivel del 1 al 12.',
      tip3: 'Usa Cambiar antes de soltar y activa Pop Giro al 100% para mezclar y encadenar combos.',
      tip4: '¡Junta dos Lv.12 para desatar una explosión de +360 puntos!',
      customizeBtn: 'Editar equipo',
      gotIt: 'Jugar',
      pointsSuffix: 'pts'
    },
    errors: {
      saveFailed: 'No se pudo sincronizar ahora. Inténtalo de nuevo.',
      nicknameInvalid: 'Escribe un apodo válido de 1 a 24 caracteres.'
    }
  }
};

export interface SoundMenuCopy {
  title: string;
  tapPreview: string;
  packs: Record<SoundPackId, { name: string; desc: string }>;
}

export const SOUND_MENU_TRANSLATIONS: Record<LocaleCode, SoundMenuCopy> = {
  'zh-CN': {
    title: '音效风格',
    tapPreview: '点击即试听并切换',
    packs: {
      mochi: { name: '柔糯水滴', desc: '轻柔解压 · 默认' },
      crystal: { name: '清脆泡泡', desc: '经典明亮 · 灵动' },
      wood: { name: '治愈木琴', desc: '温润敲击 · 原木' },
      musicbox: { name: '梦幻八音盒', desc: '清甜星光 · 治愈' },
      arcade: { name: '像素电玩', desc: '复古跳动 · 趣味' }
    }
  },
  'zh-TW': {
    title: '音效風格',
    tapPreview: '點擊即試聽並切換',
    packs: {
      mochi: { name: '柔糯水滴', desc: '輕柔解壓 · 預設' },
      crystal: { name: '清脆泡泡', desc: '經典明亮 · 靈動' },
      wood: { name: '治癒木琴', desc: '溫潤敲擊 · 原木' },
      musicbox: { name: '夢幻八音盒', desc: '清甜星光 · 治癒' },
      arcade: { name: '像素電玩', desc: '復古跳動 · 趣味' }
    }
  },
  en: {
    title: 'Sound Style',
    tapPreview: 'Tap to preview & apply',
    packs: {
      mochi: { name: 'Mochi Drop', desc: 'Soft & cozy · Default' },
      crystal: { name: 'Crystal Pop', desc: 'Classic bright chime' },
      wood: { name: 'Wood Marimba', desc: 'Warm wooden tap' },
      musicbox: { name: 'Music Box', desc: 'Dreamy celesta bell' },
      arcade: { name: 'Retro Arcade', desc: 'Playful 8-bit bloop' }
    }
  },
  ja: {
    title: 'サウンドスタイル',
    tapPreview: 'タップで試聴・切替',
    packs: {
      mochi: { name: 'もち水滴', desc: 'やさしい癒し・標準' },
      crystal: { name: 'クリスタル', desc: '爽やか定番バブル' },
      wood: { name: '木琴マリンバ', desc: 'ぬくもり木製タップ' },
      musicbox: { name: 'オルゴール', desc: 'きらめく夢色ベル' },
      arcade: { name: 'レトロゲーム', desc: '楽しい8bitポップ' }
    }
  },
  ko: {
    title: '효과음 스타일',
    tapPreview: '탭하여 미리듣기·변경',
    packs: {
      mochi: { name: '모찌 물방울', desc: '부드러운 힐링 · 기본' },
      crystal: { name: '크리스탈 팝', desc: '클래식 맑은 버블' },
      wood: { name: '우드 마림바', desc: '따뜻한 목금 타격감' },
      musicbox: { name: '오르골', desc: '몽환적인 별빛 벨' },
      arcade: { name: '레트로 아케이드', desc: '통통 튀는 8비트' }
    }
  },
  es: {
    title: 'Estilo de audio',
    tapPreview: 'Toca para probar y elegir',
    packs: {
      mochi: { name: 'Gota Mochi', desc: 'Suave y cálido · Base' },
      crystal: { name: 'Burbuja Cristal', desc: 'Clásico brillante' },
      wood: { name: 'Marimba Madera', desc: 'Toque cálido natural' },
      musicbox: { name: 'Caja Musical', desc: 'Campanilla soñadora' },
      arcade: { name: 'Arcade Retro', desc: 'Chiptune divertido' }
    }
  }
};

export interface BoardStatusCopy {
  loadGlobalFailed: string;
  loadHistoryFailed: string;
  localOnlyHint: string;
  retry: string;
}

export const BOARD_STATUS_TRANSLATIONS: Record<LocaleCode, BoardStatusCopy> = {
  'zh-CN': {
    loadGlobalFailed: '排行榜加载失败，请检查网络后重试',
    loadHistoryFailed: '云端战绩加载失败，请稍后重试',
    localOnlyHint: '云端同步失败，当前仅显示本地记录',
    retry: '重试'
  },
  'zh-TW': {
    loadGlobalFailed: '排行榜載入失敗，請檢查網路後重試',
    loadHistoryFailed: '雲端戰績載入失敗，請稍後重試',
    localOnlyHint: '雲端同步失敗，目前僅顯示本地紀錄',
    retry: '重試'
  },
  en: {
    loadGlobalFailed: 'Failed to load leaderboard. Check your connection and retry.',
    loadHistoryFailed: 'Failed to load cloud history. Please try again.',
    localOnlyHint: 'Cloud sync failed — showing local history only.',
    retry: 'Retry'
  },
  ja: {
    loadGlobalFailed: 'ランキングを読み込めませんでした。通信を確認して再試行してください',
    loadHistoryFailed: 'クラウド履歴を読み込めませんでした。もう一度お試しください',
    localOnlyHint: 'クラウド同期に失敗したため、ローカル履歴のみ表示しています',
    retry: '再試行'
  },
  ko: {
    loadGlobalFailed: '랭킹을 불러오지 못했습니다. 네트워크를 확인한 뒤 다시 시도해 주세요',
    loadHistoryFailed: '클라우드 기록을 불러오지 못했습니다. 다시 시도해 주세요',
    localOnlyHint: '클라우드 동기화 실패 — 로컬 기록만 표시 중입니다',
    retry: '다시 시도'
  },
  es: {
    loadGlobalFailed: 'No se pudo cargar el ranking. Revisa tu conexión e inténtalo de nuevo.',
    loadHistoryFailed: 'No se pudo cargar el historial en la nube. Inténtalo de nuevo.',
    localOnlyHint: 'Error de sincronización — mostrando solo historial local.',
    retry: 'Reintentar'
  }
};

export function detectInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('fatfish_pop_lang');
    if (saved && saved in TRANSLATIONS) {
      return saved as LocaleCode;
    }
  } catch {
    // Ignore storage errors
  }
  const candidates =
    navigator.languages && navigator.languages.length > 0 ? navigator.languages : [navigator.language];
  for (const raw of candidates) {
    if (!raw) continue;
    const lower = raw.toLowerCase();
    if (lower.startsWith('zh')) {
      if (lower.includes('tw') || lower.includes('hk') || lower.includes('mo') || lower.includes('hant')) {
        return 'zh-TW';
      }
      return 'zh-CN';
    }
    if (lower.startsWith('ja')) return 'ja';
    if (lower.startsWith('ko')) return 'ko';
    if (lower.startsWith('es')) return 'es';
    if (lower.startsWith('en')) return 'en';
  }
  return 'en';
}
