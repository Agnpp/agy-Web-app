export type LocaleCode = 'zh-CN' | 'zh-TW' | 'en' | 'ja' | 'ko' | 'es';

export interface LocaleMeta {
  code: LocaleCode;
  label: string;
  shortLabel: string;
  flag: string;
}

export const LOCALES: readonly LocaleMeta[] = [
  { code: 'zh-CN', label: '简体中文', shortLabel: '简中', flag: '🇨🇳' },
  { code: 'zh-TW', label: '繁體中文', shortLabel: '繁中', flag: '🇹🇼' },
  { code: 'en', label: 'English', shortLabel: 'EN', flag: '🇺🇸' },
  { code: 'ja', label: '日本語', shortLabel: '日本語', flag: '🇯🇵' },
  { code: 'ko', label: '한국어', shortLabel: '한국어', flag: '🇰🇷' },
  { code: 'es', label: 'Español', shortLabel: 'ES', flag: '🇪🇸' }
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
  guide: string;
  leaderboard: string;
  soundOn: string;
  soundOff: string;
  signIn: string;
  signOut: string;
  dragHint: string;
  dangerWarning: string;
  kingToast: string;
  doubleKingToast: string;
  comboPraise: [string, string, string, string];
  creatures: [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string
  ];
  gameOver: {
    title: string;
    newBest: string;
    finalScore: string;
    highestCreature: string;
    kings: string;
    maxCombo: string;
    merges: string;
    savedCloud: string;
    savingCloud: string;
    yourRank: string;
    signInToSave: string;
    signInBenefit: string;
    playAgain: string;
    viewLeaderboard: string;
    openInBrowser: string;
    popupBlockedHint: string;
  };
  board: {
    title: string;
    globalTab: string;
    myHistoryTab: string;
    loading: string;
    emptyGlobal: string;
    emptyHistory: string;
    signInHistoryHint: string;
    you: string;
    editNickname: string;
    nicknamePlaceholder: string;
    save: string;
    cancel: string;
    saved: string;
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
    gotIt: string;
    pointsSuffix: string;
  };
  errors: {
    authFailed: string;
    saveFailed: string;
    nicknameInvalid: string;
  };
}

export const TRANSLATIONS: Record<LocaleCode, TranslationPack> = {
  'zh-CN': {
    appTitle: '胖鱼大进化',
    appSubtitle: '深海生物合成挑战',
    backHome: '返回 FatFish 主页',
    score: '当前得分',
    best: '最高纪录',
    next: '下一个',
    swap: '换位',
    swirl: '海流',
    tideCharging: '潮汐充能',
    tideReady: '海流就绪',
    restart: '重开',
    guide: '图鉴',
    leaderboard: '排行榜',
    soundOn: '开启音效',
    soundOff: '静音',
    signIn: 'Google 登录',
    signOut: '退出',
    dragHint: '左右拖动瞄准，松手投入海洋生物',
    dangerWarning: '快要溢出水面啦！',
    kingToast: '👑 黄金胖鱼王诞生！+100',
    doubleKingToast: '✨ 双胖鱼王超新星爆发！+300',
    comboPraise: ['连击！', '超爽！', '狂潮！', '深海神级连消！'],
    creatures: [
      '小海珠',
      '小粉虾',
      '小丑鱼',
      '海星宝',
      '霓虹水母',
      '河豚球',
      '海龟君',
      '章鱼哥',
      '海豚宝',
      '星海虎鲸',
      '黄金胖鱼王'
    ],
    gameOver: {
      title: '本局结束',
      newBest: '刷新个人最高分！',
      finalScore: '最终得分',
      highestCreature: '最高进化',
      kings: '胖鱼王',
      maxCombo: '最高连击',
      merges: '进化次数',
      savedCloud: '成绩已同步到全球海洋榜',
      savingCloud: '正在保存成绩...',
      yourRank: '全球排名',
      signInToSave: '使用 Google 登录并上传成绩',
      signInBenefit: '登录后永久记录你的最佳成绩与历史战绩，冲击全球榜！',
      playAgain: '再来一局',
      viewLeaderboard: '全球榜',
      openInBrowser: '在浏览器中打开以登录',
      popupBlockedHint: '若登录弹窗被拦截，请点击下方链接在新标签页打开登录。'
    },
    board: {
      title: 'FatFish 全球榜',
      globalTab: '全球 Top 50',
      myHistoryTab: '我的战绩',
      loading: '正在加载榜单...',
      emptyGlobal: '暂时还没有上榜玩家，快来抢占榜首！',
      emptyHistory: '还没有已保存的对局记录，玩完一局即可自动记录！',
      signInHistoryHint: '使用 Google 登录后即可查看你的个人历史战绩。',
      you: '我',
      editNickname: '改昵称',
      nicknamePlaceholder: '输入 1-24 字公开昵称',
      save: '保存',
      cancel: '取消',
      saved: '已更新',
      gamesUnit: '局',
      comboLabel: '连击',
      mergesLabel: '进化',
      close: '关闭'
    },
    evolution: {
      title: '海洋生物进化图鉴',
      subtitle: '两个相同生物相遇即可进化升级，目标唤醒黄金胖鱼王！',
      tip1: '单指按住屏幕左右滑动瞄准，松手投入海洋槽中。',
      tip2: '每次投放前可使用「换位」，将当前与下一个生物互换以规划连锁！',
      tip3: '持续合成可为「潮汐能量」充能，满 100% 随时释放「海流旋涡」翻动海洋促成连消。',
      tip4: '两只黄金胖鱼王相遇将触发深海超新星爆发，额外狂揽 +300 分！',
      gotIt: '继续潜海',
      pointsSuffix: '分'
    },
    errors: {
      authFailed: '登录未完成，请重试。',
      saveFailed: '成绩保存失败，请稍后重试。',
      nicknameInvalid: '请输入 1 到 24 个字符的有效昵称。'
    }
  },
  'zh-TW': {
    appTitle: '胖魚大進化',
    appSubtitle: '深海生物合成挑戰',
    backHome: '返回 FatFish 主頁',
    score: '目前分數',
    best: '最高紀錄',
    next: '下一個',
    swap: '換位',
    swirl: '海流',
    tideCharging: '潮汐充能',
    tideReady: '海流就緒',
    restart: '重來',
    guide: '圖鑑',
    leaderboard: '排行榜',
    soundOn: '開啟音效',
    soundOff: '靜音',
    signIn: 'Google 登入',
    signOut: '登出',
    dragHint: '左右拖曳瞄準，放開投入海洋生物',
    dangerWarning: '快要溢出水面啦！',
    kingToast: '👑 黃金胖魚王誕生！+100',
    doubleKingToast: '✨ 雙胖魚王超新星爆發！+300',
    comboPraise: ['連擊！', '超爽！', '狂潮！', '深海神級連鎖！'],
    creatures: [
      '小海珠',
      '小粉蝦',
      '小丑魚',
      '海星寶',
      '霓虹水母',
      '河豚球',
      '海龜君',
      '章魚哥',
      '海豚寶',
      '星海虎鯨',
      '黃金胖魚王'
    ],
    gameOver: {
      title: '本局結束',
      newBest: '刷新個人最高分！',
      finalScore: '最終分數',
      highestCreature: '最高進化',
      kings: '胖魚王',
      maxCombo: '最高連擊',
      merges: '進化次數',
      savedCloud: '成績已同步至全球海洋榜',
      savingCloud: '正在儲存成績...',
      yourRank: '全球排名',
      signInToSave: '使用 Google 登入並上傳成績',
      signInBenefit: '登入後即可保存最佳紀錄與對局歷史，挑戰全球榜！',
      playAgain: '再玩一局',
      viewLeaderboard: '全球榜',
      openInBrowser: '在瀏覽器中開啟以登入',
      popupBlockedHint: '若登入視窗被封鎖，請點擊下方連結於新分頁登入。'
    },
    board: {
      title: 'FatFish 全球榜',
      globalTab: '全球 Top 50',
      myHistoryTab: '我的戰績',
      loading: '載入榜單中...',
      emptyGlobal: '目前還沒有上榜玩家，快來搶下第一名！',
      emptyHistory: '還沒有已儲存的對局紀錄，完成一局即可自動保存！',
      signInHistoryHint: '使用 Google 登入即可查看個人歷史戰績。',
      you: '我',
      editNickname: '改暱稱',
      nicknamePlaceholder: '輸入 1-24 字公開暱稱',
      save: '儲存',
      cancel: '取消',
      saved: '已更新',
      gamesUnit: '局',
      comboLabel: '連擊',
      mergesLabel: '進化',
      close: '關閉'
    },
    evolution: {
      title: '海洋生物進化圖鑑',
      subtitle: '兩個相同生物相遇即可進化升級，目標喚醒黃金胖魚王！',
      tip1: '單指按住螢幕左右滑動瞄準，放手投入海洋槽中。',
      tip2: '每次投放前可使用「換位」，將目前與下一個生物互換來規劃連鎖！',
      tip3: '持續合成可為「潮汐能量」充能，滿 100% 隨時釋放「海流旋渦」觸發連消。',
      tip4: '兩隻黃金胖魚王相遇將觸發超新星爆發，額外獲得 +300 分！',
      gotIt: '繼續潛海',
      pointsSuffix: '分'
    },
    errors: {
      authFailed: '登入未完成，請再試一次。',
      saveFailed: '成績儲存失敗，請稍後再試。',
      nicknameInvalid: '請輸入 1 到 24 個字元的有效暱稱。'
    }
  },
  en: {
    appTitle: 'FatFish Pop',
    appSubtitle: 'Deep-Sea Creature Evolution',
    backHome: 'Back to FatFish Home',
    score: 'Score',
    best: 'Best',
    next: 'Next',
    swap: 'Swap',
    swirl: 'Swirl',
    tideCharging: 'Tide Surge',
    tideReady: 'Swirl Ready!',
    restart: 'Restart',
    guide: 'Guide',
    leaderboard: 'Ranks',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    signIn: 'Sign in',
    signOut: 'Sign out',
    dragHint: 'Drag to aim, release to drop',
    dangerWarning: 'Waterline alert!',
    kingToast: '👑 GOLDEN FATFISH KING! +100',
    doubleKingToast: '✨ DOUBLE KING SUPERNOVA! +300',
    comboPraise: ['Splash!', 'Tidal!', 'Surge!', 'OCEAN LEGEND!'],
    creatures: [
      'Sea Pearl',
      'Coral Shrimp',
      'Clownfish',
      'Starfish',
      'Neon Jelly',
      'Mint Puffer',
      'Reef Turtle',
      'Octopus',
      'Wave Dolphin',
      'Star Orca',
      'FatFish King'
    ],
    gameOver: {
      title: 'Dive Complete',
      newBest: 'New Personal Best!',
      finalScore: 'Final Score',
      highestCreature: 'Top Species',
      kings: 'FatFish Kings',
      maxCombo: 'Max Combo',
      merges: 'Evolutions',
      savedCloud: 'Saved to Global Leaderboard',
      savingCloud: 'Saving your score...',
      yourRank: 'Global Rank',
      signInToSave: 'Sign in with Google to Save Score',
      signInBenefit: 'Save your best score, track match history, and climb the global ranks.',
      playAgain: 'Play Again',
      viewLeaderboard: 'Leaderboard',
      openInBrowser: 'Open in Browser to Sign In',
      popupBlockedHint: 'If the sign-in popup was blocked, open in a standalone browser tab.'
    },
    board: {
      title: 'FatFish Leaderboard',
      globalTab: 'Global Top 50',
      myHistoryTab: 'My History',
      loading: 'Loading rankings...',
      emptyGlobal: 'No scores yet — be the first to claim #1!',
      emptyHistory: 'No saved runs yet. Finish a game to record your score!',
      signInHistoryHint: 'Sign in with Google to view your personal match history.',
      you: 'You',
      editNickname: 'Edit Name',
      nicknamePlaceholder: 'Public nickname (1-24 chars)',
      save: 'Save',
      cancel: 'Cancel',
      saved: 'Updated',
      gamesUnit: 'runs',
      comboLabel: 'Combo',
      mergesLabel: 'Merges',
      close: 'Close'
    },
    evolution: {
      title: 'Ocean Evolution Guide',
      subtitle: 'Merge matching sea creatures to evolve all the way to the Golden FatFish King!',
      tip1: 'Slide one finger left or right to aim, then lift to drop into the reef tank.',
      tip2: 'Tap Swap before dropping to trade your current and next creature for smarter chains.',
      tip3: 'Merges charge your Tide Surge meter—at 100%, tap Swirl to stir the reef into surprise combos!',
      tip4: 'Merge two Golden FatFish Kings to unleash a +300 Supernova blast and clear room!',
      gotIt: 'Back to Reef',
      pointsSuffix: 'pts'
    },
    errors: {
      authFailed: 'Sign-in was cancelled or failed. Please try again.',
      saveFailed: 'Could not save score. Please try again.',
      nicknameInvalid: 'Please enter a nickname between 1 and 24 characters.'
    }
  },
  ja: {
    appTitle: 'ファットフィッシュ進化',
    appSubtitle: '深海いきもの合体パズル',
    backHome: 'FatFish ホームに戻る',
    score: 'スコア',
    best: 'ベスト',
    next: 'ネクスト',
    swap: '入替',
    swirl: '海流',
    tideCharging: 'タイドチャージ',
    tideReady: '海流準備OK',
    restart: 'やり直す',
    guide: '図鑑',
    leaderboard: 'ランキング',
    soundOn: '音あり',
    soundOff: 'ミュート',
    signIn: 'Googleログイン',
    signOut: 'ログアウト',
    dragHint: '左右にスライドして狙い、離して落とす',
    dangerWarning: '水面ライン注意！',
    kingToast: '👑 黄金ファットフィッシュ王誕生！+100',
    doubleKingToast: '✨ ダブル王スーパーノヴァ！+300',
    comboPraise: ['スプラッシュ！', 'いい波！', 'すごい！', '深海レジェンド！'],
    creatures: [
      'シーパール',
      'ピンクエビ',
      'クマノミ',
      'ヒトデ',
      'ネオンクラゲ',
      'ミントフグ',
      'ウミガメ',
      'タコくん',
      'イルカ',
      'スターシャチ',
      '黄金胖魚王'
    ],
    gameOver: {
      title: 'ゲームオーバー',
      newBest: '自己ベスト更新！',
      finalScore: '最終スコア',
      highestCreature: '最大いきもの',
      kings: '胖魚王',
      maxCombo: '最大コンボ',
      merges: '進化回数',
      savedCloud: '世界ランキングに保存しました',
      savingCloud: 'スコアを保存中...',
      yourRank: '世界順位',
      signInToSave: 'Googleでログインしてスコア保存',
      signInBenefit: 'ハイスコアとプレイ履歴を記録して世界ランキングに挑戦しよう！',
      playAgain: 'もう一度遊ぶ',
      viewLeaderboard: 'ランキング',
      openInBrowser: 'ブラウザで開いてログイン',
      popupBlockedHint: 'ポップアップがブロックされた場合は、ブラウザで開いてログインしてください。'
    },
    board: {
      title: 'FatFish 世界ランキング',
      globalTab: '世界トップ50',
      myHistoryTab: 'マイ履歴',
      loading: '読み込み中...',
      emptyGlobal: 'まだ記録がありません。最初の1位を目指そう！',
      emptyHistory: 'まだ保存された記録がありません。',
      signInHistoryHint: 'Googleでログインすると自分のプレイ履歴を確認できます。',
      you: 'あなた',
      editNickname: '名前変更',
      nicknamePlaceholder: '公開ニックネーム (1〜24文字)',
      save: '保存',
      cancel: 'キャンセル',
      saved: '更新完了',
      gamesUnit: '回',
      comboLabel: 'コンボ',
      mergesLabel: '進化',
      close: '閉じる'
    },
    evolution: {
      title: '深海いきもの進化図鑑',
      subtitle: '同じいきものを合体させて黄金ファットフィッシュ王を目指そう！',
      tip1: '指1本で左右にスライドして狙い、離すと水槽に落ちます。',
      tip2: '「入替」ボタンで今落とすいきものとネクストを交換して戦略的に連鎖！',
      tip3: '合体でタイドゲージが100%になると「海流」で渦を起こして大連鎖を狙えます。',
      tip4: '2匹の黄金王が合体すると+300点のスーパーノヴァ大爆発！',
      gotIt: 'ゲームに戻る',
      pointsSuffix: '点'
    },
    errors: {
      authFailed: 'ログインできませんでした。もう一度お試しください。',
      saveFailed: 'スコアの保存に失敗しました。',
      nicknameInvalid: '1〜24文字のニックネームを入力してください。'
    }
  },
  ko: {
    appTitle: '팻피쉬 진화',
    appSubtitle: '심해 생물 합체 퍼즐',
    backHome: 'FatFish 홈으로',
    score: '점수',
    best: '최고 기록',
    next: '다음',
    swap: '교체',
    swirl: '해류',
    tideCharging: '조류 충전',
    tideReady: '해류 준비됨',
    restart: '다시하기',
    guide: '도감',
    leaderboard: '랭킹',
    soundOn: '소리 켜짐',
    soundOff: '음소거',
    signIn: 'Google 로그인',
    signOut: '로그아웃',
    dragHint: '좌우로 드래그해 조준하고 손을 떼세요',
    dangerWarning: '수면 초과 주의!',
    kingToast: '👑 황금 팻피쉬 킹 탄생! +100',
    doubleKingToast: '✨ 더블 킹 슈퍼노바 폭발! +300',
    comboPraise: ['첨벙!', '짜릿해요!', '대박!', '심해의 전설!'],
    creatures: [
      '바다 진주',
      '분홍 새우',
      '흰동가리',
      '불가사리',
      '네온 해파리',
      '민트 복어',
      '바다 거북',
      '문어',
      '돌고래',
      '별 범고래',
      '황금 팻피쉬 킹'
    ],
    gameOver: {
      title: '게임 오버',
      newBest: '최고 기록 경신!',
      finalScore: '최종 점수',
      highestCreature: '최고 진화',
      kings: '팻피쉬 킹',
      maxCombo: '최대 콤보',
      merges: '진화 횟수',
      savedCloud: '글로벌 랭킹에 점수가 저장되었습니다',
      savingCloud: '점수 저장 중...',
      yourRank: '글로벌 순위',
      signInToSave: 'Google 로그인하고 점수 저장',
      signInBenefit: '로그인하여 최고 기록과 플레이 내역을 저장하고 글로벌 랭킹에 도전하세요!',
      playAgain: '다시 플레이',
      viewLeaderboard: '랭킹 보기',
      openInBrowser: '브라우저에서 열어 로그인',
      popupBlockedHint: '팝업이 차단된 경우 새 브라우저 탭에서 열어 로그인하세요.'
    },
    board: {
      title: 'FatFish 글로벌 랭킹',
      globalTab: '글로벌 Top 50',
      myHistoryTab: '내 기록',
      loading: '랭킹 불러오는 중...',
      emptyGlobal: '아직 등록된 기록이 없어요. 첫 1위의 주인공이 되어보세요!',
      emptyHistory: '저장된 플레이 기록이 아직 없습니다.',
      signInHistoryHint: 'Google로 로그인하면 내 플레이 기록을 확인할 수 있습니다.',
      you: '나',
      editNickname: '닉네임 변경',
      nicknamePlaceholder: '공개 닉네임 (1~24자)',
      save: '저장',
      cancel: '취소',
      saved: '저장됨',
      gamesUnit: '판',
      comboLabel: '콤보',
      mergesLabel: '진화',
      close: '닫기'
    },
    evolution: {
      title: '심해 생물 진화 도감',
      subtitle: '같은 바다 생물을 합쳐 황금 팻피쉬 킹까지 진화시켜 보세요!',
      tip1: '한 손가락으로 좌우 드래그해 조준하고 손을 떼면 떨어집니다.',
      tip2: '「교체」 버튼으로 현재 생물과 다음 생물을 바꿔 전략적으로 연쇄를 노리세요.',
      tip3: '합칠수록 조류 게이지가 차오르며 100%가 되면 「해류」 소용돌이를 발동할 수 있어요!',
      tip4: '황금 팻피쉬 킹 두 마리가 만나면 +300 슈퍼노바 폭발이 일어납니다!',
      gotIt: '게임 계속하기',
      pointsSuffix: '점'
    },
    errors: {
      authFailed: '로그인이 완료되지 않았습니다. 다시 시도해 주세요.',
      saveFailed: '점수 저장에 실패했습니다.',
      nicknameInvalid: '1~24자의 닉네임을 입력해 주세요.'
    }
  },
  es: {
    appTitle: 'FatFish Pop',
    appSubtitle: 'Evolución Marina',
    backHome: 'Volver a FatFish',
    score: 'Puntos',
    best: 'Récord',
    next: 'Sig.',
    swap: 'Cambiar',
    swirl: 'Remolino',
    tideCharging: 'Energía Marea',
    tideReady: '¡Remolino listo!',
    restart: 'Reiniciar',
    guide: 'Guía',
    leaderboard: 'Ranking',
    soundOn: 'Sonido',
    soundOff: 'Silencio',
    signIn: 'Entrar',
    signOut: 'Salir',
    dragHint: 'Desliza para apuntar y suelta para lanzar',
    dangerWarning: '¡Cuidado con el nivel!',
    kingToast: '👑 ¡REY FATFISH DORADO! +100',
    doubleKingToast: '✨ ¡SUPERNOVA DOBLE REY! +300',
    comboPraise: ['¡Splash!', '¡Ola!', '¡Genial!', '¡LEYENDA MARINA!'],
    creatures: [
      'Perla Marina',
      'Camarón',
      'Pez Payaso',
      'Estrella',
      'Medusa Neón',
      'Pez Globo',
      'Tortuga',
      'Pulpo',
      'Delfín',
      'Orca Estelar',
      'Rey FatFish'
    ],
    gameOver: {
      title: 'Fin de inmersión',
      newBest: '¡Nuevo récord personal!',
      finalScore: 'Puntuación final',
      highestCreature: 'Especie mayor',
      kings: 'Reyes FatFish',
      maxCombo: 'Combo máx.',
      merges: 'Evoluciones',
      savedCloud: 'Puntuación guardada en el ranking global',
      savingCloud: 'Guardando puntuación...',
      yourRank: 'Posición global',
      signInToSave: 'Inicia sesión con Google para guardar',
      signInBenefit: 'Guarda tu récord, consulta tu historial y compite en el ranking mundial.',
      playAgain: 'Jugar otra vez',
      viewLeaderboard: 'Ranking',
      openInBrowser: 'Abrir en navegador para iniciar sesión',
      popupBlockedHint: 'Si la ventana fue bloqueada, abre el juego en una pestaña nueva.'
    },
    board: {
      title: 'Ranking FatFish',
      globalTab: 'Top 50 Global',
      myHistoryTab: 'Mi Historial',
      loading: 'Cargando ranking...',
      emptyGlobal: 'Aún no hay puntuaciones. ¡Sé el número 1!',
      emptyHistory: 'Todavía no tienes partidas guardadas.',
      signInHistoryHint: 'Inicia sesión con Google para ver tu historial personal.',
      you: 'Tú',
      editNickname: 'Cambiar apodo',
      nicknamePlaceholder: 'Apodo público (1-24 caracteres)',
      save: 'Guardar',
      cancel: 'Cancelar',
      saved: 'Actualizado',
      gamesUnit: 'partidas',
      comboLabel: 'Combo',
      mergesLabel: 'Evoluciones',
      close: 'Cerrar'
    },
    evolution: {
      title: 'Guía de Evolución Marina',
      subtitle: '¡Combina criaturas iguales para evolucionar hasta el Rey FatFish Dorado!',
      tip1: 'Desliza con un dedo para apuntar y suelta para lanzar al acuario.',
      tip2: 'Pulsa Cambiar antes de soltar para intercambiar tu criatura actual y la siguiente.',
      tip3: 'Cada fusión recarga la Energía Marea; al 100% activa Remolino para provocar combos.',
      tip4: '¡Junta dos Reyes FatFish para desatar una Supernova de +300 puntos!',
      gotIt: 'Volver al juego',
      pointsSuffix: 'pts'
    },
    errors: {
      authFailed: 'No se pudo iniciar sesión. Inténtalo de nuevo.',
      saveFailed: 'No se pudo guardar la puntuación.',
      nicknameInvalid: 'Escribe un apodo válido de 1 a 24 caracteres.'
    }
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
    // Ignore storage restrictions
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
