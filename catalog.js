const pages = 'https://catchtest.github.io/';
const basePaths = { 'zh-Hant': 'zh-TW/', 'zh-Hans': 'zh-CN/', ja: 'ja/', en: 'en/' };
const dynasty = { 'zh-Hant': '漢堂國際資訊', 'zh-Hans': '汉堂国际资讯', ja: '漢堂国際資訊', en: 'Dynasty International Information' };
const mardek = {
  image: 'mardek.webp', platform: 'Flash', genre: 'classic', year: 2007, endYear: 2010,
  resource: { type: 'official', url: 'https://alorafane.com/games#:~:text=This%20was%20quite%20a%20hit' },
  names: { en: 'Mardek RPG' },
  developers: { en: 'Pseudolonewolf' }
};
const games = [
  {
    id: 'azure', image: 'azure.webp', year: 2016, platform: 'mobile', genre: 'arpg',
    url: pages + 'Sokulibe-Data/', keywords: 'Sokulibe ソクリベ iOS Android',
    resource: { type: 'official', url: 'https://sega-playheart.co.jp/service/smartphone/#:~:text=蒼空のリベラシオン' },
    names: { 'zh-Hant': '蒼空解放', 'zh-Hans': '苍空解放', ja: '蒼空のリベラシオン', en: 'Liberasion of Azure' },
    developers: { 'zh-Hant': 'SEGA Games／PlayHeart', 'zh-Hans': 'SEGA Games／PlayHeart', ja: 'セガゲームス／プレイハート', en: 'SEGA Games / PlayHeart' }
  },
  {
    id: 'dawn', image: 'dawn.webp', year: 2025, platform: 'PC', genre: 'escape',
    url: 'https://back-to-the-dawn-data.vercel.app/',
    paths: { ...basePaths, de: 'de/', es: 'es/', ko: 'ko/', ru: 'ru/', vi: 'vi/' },
    resource: {
      type: 'official', url: 'https://www.spiralupgames.com/projects/back-to-the-dawn',
      zh: 'https://www.spiralupgames.com/zh/projects/back-to-the-dawn'
    },
    names: { 'zh-Hant': '動物迷城', 'zh-Hans': '动物迷城', ja: 'ブレイク・ザ・アニマル・プリズン', ko: 'Back to the Dawn ~브레이크 더 애니멀 프리즌~', en: 'Back to the Dawn' },
    developers: { en: 'Metal Head Games' }
  },
  {
    id: 'tdj', image: 'tdj.webp', year: 1999, platform: 'PC', genre: 'srpg',
    url: pages + 'TdjArchive/', keywords: 'TDJ',
    resource: { type: 'wikipedia', url: 'https://zh.wikipedia.org/zh-tw/天地劫系列#:~:text=天地劫：神魔至尊傳' },
    names: { 'zh-Hant': '天地劫：神魔至尊傳', 'zh-Hans': '天地劫：神魔至尊传', ja: '天地劫：神魔至尊伝', en: 'Tiandi Jie: Shenmo Zhizun Zhuan' },
    developers: dynasty
  },
  {
    id: 'underkeep', image: 'underkeep.webp', year: 2026, platform: 'PC', genre: 'dungeon',
    url: pages + 'UnderkeepGameArchive/',
    paths: { ...basePaths, cs: 'cs/', de: 'de/', es: 'es/', fr: 'fr/', pl: 'pl/', ru: 'ru/' },
    resource: { type: 'official', url: 'https://www.rakeingrass.com/game_underkeep.php' },
    names: { en: 'Underkeep' },
    developers: { en: 'Rake in Grass' }
  },
  {
    id: 'valkyrie', image: 'valkyrie.webp', year: 2008, platform: 'Nintendo DS', genre: 'srpg',
    url: pages + 'ValkyrieProfileCotPArchive/', keywords: 'NDS CotP',
    resource: { type: 'official', url: 'https://www.jp.square-enix.com/game/detail/vp_toga/' },
    paths: { 'zh-Hans': '?lang=zh-Hans', ja: '?lang=ja', en: '?lang=en', ko: '?lang=ko', es: '?lang=es', fr: '?lang=fr' },
    names: { 'zh-Hant': '女神戰記：負罪者', 'zh-Hans': '女神战记：负罪者', ja: 'ヴァルキリープロファイル 咎を背負う者', ko: '발키리 프로파일 죄를 짊어진 자', en: 'Valkyrie Profile: Covenant of the Plume' },
    developers: { ja: 'トライエース', en: 'tri-Ace' }
  },
  {
    id: 'aress', image: 'aress.webp', year: 1994, platform: 'PC-98 / DOS', genre: 'srpg',
    url: pages + 'AressGameArchive/', paths: { 'zh-Hant': '', ja: 'ja/' },
    names: { 'zh-Hant': '亞里斯王物語', 'zh-Hans': '亚里斯王物语', ja: 'アレス王の物語', en: 'The Story of King Aress' },
    developers: { ja: 'ガスト', en: 'Gust' }
  },
  {
    id: 'appareden', image: 'appareden-box.webp', year: 1995, platform: 'PC-98 / DOS', genre: 'classic',
    url: pages + 'ApparedenGameArchive/', paths: { 'zh-Hant': '', ja: 'ja/', en: 'en/' },
    resource: { type: 'support', url: 'https://www.entergram.co.jp/support/faq_or.html' },
    names: { 'zh-Hant': '天晴傳－伏龍之章', 'zh-Hans': '天晴传－伏龙之章', ja: 'あっぱれ伝 ～伏龍の章～', en: 'Appareden: The Sacrosanct Dragon' },
    developers: { en: 'TGL' }
  },
  {
    id: 'blast', image: 'blast-intro.webp', year: 2000, platform: 'PC', genre: 'school',
    url: pages + 'FightingBlastArchive/',
    resource: { type: 'bangumi', url: 'https://bgm.tv/subject/332806' },
    names: { 'zh-Hant': '疾風少年隊', 'zh-Hans': '疾风少年队', ja: '疾風少年隊', en: 'The Fighting Blast' },
    developers: dynasty
  },
  {
    id: 'tf1', image: 'tf1.webp', year: 2001, platform: 'PC', genre: 'srpg',
    url: pages + 'ThunderForceArchive/tf1/', keywords: 'TF1',
    resource: { type: 'bangumi', url: 'https://bgm.tv/subject/127419' },
    names: { 'zh-Hant': '致命武力', 'zh-Hans': '致命武力', ja: '致命武力', en: 'Thunder Force' },
    developers: dynasty
  },
  {
    id: 'tf2', image: 'tf2.webp', year: 2002, platform: 'PC', genre: 'srpg',
    url: pages + 'ThunderForceArchive/tf2/', keywords: 'TF2',
    resource: { type: 'bangumi', url: 'https://bgm.tv/subject/86822' },
    names: { 'zh-Hant': '致命武力2：重生', 'zh-Hans': '致命武力2：重生', ja: '致命武力2：重生', en: 'Thunder Force 2: Rebirth' },
    developers: dynasty
  },
  {
    ...mardek, id: 'mardek-archive', url: pages + 'MardekArchive/',
    paths: { 'zh-Hant': '?lang=zh-Hant', en: '?lang=en' },
    keywords: '馬德克 RPG 马德克 RPG'
  }
];

const translatedGames = [
  {
    ...mardek, id: 'mardek',
    url: pages + 'MARDEK-RPG-zh-TW/', guide: pages + 'MARDEK-RPG-zh-TW/guide.html',
    translationDate: '2026-12-20'
  }
];
