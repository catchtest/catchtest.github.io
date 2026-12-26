// Language order throughout the catalogue: 繁體中文, 简体中文, 日本語, English.
const locales = ['zh-Hant', 'zh-Hans', 'ja', 'en'];
const messages = {
  owner: ['蕭雲的', '萧云的', '蕭雲の', "XiaoYun's"],
  title: ['遊戲資料館', '游戏资料馆', 'ゲーム資料館', 'Game Archive'],
  archive: ['遊戲資料站', '游戏资料站', 'ゲーム攻略サイト', 'Game guides'],
  translations: ['AI翻譯遊戲', 'AI翻译游戏', 'AI翻訳ゲーム', 'AI-translated games'],
  language: ['選擇語言', '选择语言', '言語を選択', 'Choose language'],
  search: ['搜尋遊戲', '搜索游戏', 'ゲームを検索', 'Search games'],
  grid: ['卡片檢視', '卡片视图', 'グリッド表示', 'Grid view'],
  list: ['列表檢視', '列表视图', 'リスト表示', 'List view'],
  empty: ['找不到符合的遊戲', '找不到匹配的游戏', '該当するゲームがありません', 'No games found'],
  clear: ['清除搜尋', '清除搜索', '検索をクリア', 'Clear search'],
  rights: ['遊戲圖片與商標歸各權利人所有。', '游戏图片与商标归各权利人所有。', 'ゲーム画像や商標の権利は各権利者に帰属します。', 'Game artwork and trademarks belong to their respective owners.'],
  top: ['回到頂端', '返回顶部', 'トップへ', 'Back to top'],
  guide: ['繁中攻略', '繁中攻略', '攻略（繁体字）', 'Guide (ZH-TW)'],
  arpg: ['動作 RPG', '动作 RPG', 'アクションRPG', 'Action RPG'],
  srpg: ['策略戰棋', '策略战棋', 'シミュレーションRPG', 'Tactical RPG'],
  escape: ['監獄生存 RPG', '监狱生存 RPG', '脱獄RPG', 'Prison RPG'],
  dungeon: ['地城探索', '地牢探索', 'ダンジョンRPG', 'Dungeon crawler'],
  classic: ['回合制 RPG', '回合制 RPG', 'ターン制RPG', 'Turn-based RPG'],
  school: ['校園 RPG', '校园 RPG', '学園RPG', 'School RPG'],
  single: ['繁體中文', '繁体中文', '繁体字中国語', 'Traditional Chinese'],
  mobile: ['手機', '手机', 'スマートフォン', 'Mobile'],
  developer: ['遊戲開發', '游戏开发', '開発元', 'Developer'],
  official: ['遊戲官網', '游戏官网', 'ゲーム公式サイト', 'Official game site'],
  support: ['官方常見問題', '官方常见问题', '公式FAQ', 'Official FAQ'],
  wikipedia: ['維基百科', '维基百科', 'ウィキペディア', 'Wikipedia'],
  bangumi: ['Bangumi 社群 Wiki', 'Bangumi 社区 Wiki', 'Bangumi コミュニティ Wiki', 'Bangumi community wiki'],
  translation: ['翻譯語言與發布日期', '翻译语言与发布日期', '翻訳言語と公開日', 'Translation language and release date'],
  languages: ['資料站語言', '资料站语言', 'サイトの言語', 'Site languages'],
};
const pages = 'https://catchtest.github.io/';
const paths = ['zh-TW/', 'zh-CN/', 'ja/', 'en/'];
const dynasty = ['漢堂國際資訊', '汉堂国际资讯', '漢堂国際資訊', 'Dynasty International Information'];
const games = [
  {
    image: 'azure.jpg', year: 2016, platform: 'mobile', genre: 'arpg',
    url: pages + 'Sokulibe-Data/', keywords: 'Sokulibe ソクリベ iOS Android',
    resource: { type: 'official', url: 'https://sega-playheart.co.jp/service/smartphone/#:~:text=蒼空のリベラシオン' },
    names: ['蒼空解放', '苍空解放', '蒼空のリベラシオン', 'Liberasion of Azure'],
    developers: ['SEGA Games／PlayHeart', 'SEGA Games／PlayHeart', 'セガゲームス／プレイハート', 'SEGA Games / PlayHeart'],
    summaries: [
      '由 SEGA Games 與 PlayHeart 共同製作。羅蘭率領革命軍，試圖奪回遭帝國佔領的王都。',
      '由 SEGA Games 与 PlayHeart 共同制作。罗兰率领革命军，试图夺回被帝国占领的王都。',
      'セガゲームスとプレイハートが共同開発。帝国に占領された王都を取り戻すため、ロランは革命軍を率いて出陣する。',
      'Co-developed by SEGA Games and PlayHeart. Roland leads a revolutionary army to reclaim the royal capital from the empire.'
    ]
  },
  {
    image: 'dawn.jpg', year: 2025, platform: 'PC', genre: 'escape',
    url: 'https://back-to-the-dawn-data.vercel.app/', paths, languages: '繁中 · 简中 · 日本語 · EN +5',
    resource: {
      type: 'official', url: 'https://www.spiralupgames.com/projects/back-to-the-dawn',
      zh: 'https://www.spiralupgames.com/zh/projects/back-to-the-dawn'
    },
    names: ['動物迷城', '动物迷城', 'ブレイク・ザ・アニマル・プリズン', 'Back to the Dawn'],
    developers: Array(4).fill('Metal Head Games'),
    summaries: [
      '由 Metal Head Games 製作。狐狸記者託馬斯遭人陷害入獄，黑豹警察鮑勃則在同一座監獄裡當臥底。',
      '由 Metal Head Games 制作。狐狸记者托马斯遭人陷害入狱，黑豹警察鲍勃则在同一座监狱里当卧底。',
      'Metal Head Gamesが開発。無実の罪で投獄されたキツネの記者トーマスと、同じ刑務所に潜入した黒ヒョウの捜査官ボブの物語。',
      'Developed by Metal Head Games. Thomas, a fox reporter, is framed and sent to prison. Bob, a panther detective, goes undercover there.'
    ]
  },
  {
    image: 'tdj.jpg', year: 1999, platform: 'PC', genre: 'srpg',
    url: pages + 'TdjArchive/', keywords: 'TDJ',
    resource: { type: 'wikipedia', url: 'https://zh.wikipedia.org/zh-tw/天地劫系列#:~:text=天地劫：神魔至尊傳' },
    names: ['天地劫：神魔至尊傳', '天地劫：神魔至尊传', '天地劫：神魔至尊伝', 'Tiandi Jie: Shenmo Zhizun Zhuan'],
    developers: dynasty,
    summaries: [
      '漢堂國際資訊製作的《天地劫》三部曲第一作。殷劍平被逐出師門後，在茶館結識了封寒月，兩人從此結伴同行。',
      '汉堂国际资讯制作的《天地劫》三部曲第一作。殷剑平被逐出师门后，在茶馆结识了封寒月，两人从此结伴同行。',
      '漢堂国際資訊が手がけた『天地劫』三部作の第1作。師匠から破門された殷剣平は、茶館で出会った封寒月と旅を共にする。',
      'The first game in Dynasty’s Tiandi Jie trilogy. After his master expels him, Yin Jianping meets Feng Hanyue at a teahouse and the two travel together.'
    ]
  },
  {
    image: 'underkeep.jpg', year: 2026, platform: 'PC', genre: 'dungeon',
    url: pages + 'UnderkeepGameArchive/', paths, languages: '繁中 · 简中 · 日本語 · EN +6',
    resource: { type: 'official', url: 'https://www.rakeingrass.com/game_underkeep.php' },
    names: Array(4).fill('Underkeep'),
    developers: Array(4).fill('Rake in Grass'),
    summaries: [
      '由捷克工作室 Rake in Grass 製作。四名冒險者收到一封匿名求助信，來到深堡村尋找失蹤的矮人遠征隊。',
      '由捷克工作室 Rake in Grass 制作。四名冒险者收到一封匿名求助信，来到深堡村寻找失踪的矮人远征队。',
      'チェコのRake in Grassが開発。差出人不明の手紙に導かれ、アンダーキープ村を訪れた4人の冒険者が、消息を絶ったドワーフ遠征隊を捜す。',
      'Developed by Czech studio Rake in Grass. An unsigned letter brings four adventurers to Underkeep, where they search for a missing dwarven expedition.'
    ]
  },
  {
    image: 'valkyrie.webp', year: 2008, platform: 'Nintendo DS', genre: 'srpg',
    url: pages + 'ValkyrieProfileCotPArchive/', keywords: 'NDS CotP',
    resource: { type: 'official', url: 'https://www.jp.square-enix.com/game/detail/vp_toga/' },
    paths: ['?lang=zh-Hans', '?lang=zh-Hans', '?lang=ja', '?lang=en'], languages: '简中 · 日本語 · EN +3',
    names: ['女神戰記：負罪者', '女神战记：负罪者', 'ヴァルキリープロファイル 咎を背負う者', 'Valkyrie Profile: Covenant of the Plume'],
    developers: ['tri-Ace', 'tri-Ace', 'トライエース', 'tri-Ace'],
    summaries: [
      '由 tri-Ace 製作。威爾弗雷德認為是帶走父親靈魂的女武神害他家破人亡，決心向她復仇。',
      '由 tri-Ace 制作。威尔弗雷德认为是带走父亲灵魂的女武神害他家破人亡，决心向她复仇。',
      'トライエースが開発。ウィルフレドは家族の不幸を、戦死した父の魂を連れ去った戦乙女のせいだと考え、復讐を誓う。',
      'Developed by tri-Ace. Wylfred blames his family’s misfortunes on the Valkyrie who claimed his father’s soul in battle and vows revenge.'
    ]
  },
  {
    image: 'aress.jpg', year: 1994, platform: 'PC-98 / DOS', genre: 'srpg',
    url: pages + 'AressGameArchive/', paths: ['', '', 'ja/', ''], languages: '繁中 · 日本語',
    names: ['亞里斯王物語', '亚里斯王物语', 'アレス王の物語', 'The Story of King Aress'],
    developers: ['Gust', 'Gust', 'ガスト', 'Gust'],
    summaries: [
      'Gust 製作的第一款遊戲。十六歲生日那天，亞里斯從養父留下的信中得知自己是亡國王子。',
      'Gust 制作的第一款游戏。十六岁生日那天，亚里斯从养父留下的信中得知自己是亡国王子。',
      'ガストが初めて手がけた作品。16歳の誕生日に養父が残した手紙を読み、アレスは自分が滅びた国の王子だと知る。',
      'Gust’s debut game. On his sixteenth birthday, Aress learns from his foster father’s letter that he is heir to a fallen kingdom.'
    ]
  },
  {
    image: 'appareden-box.webp', year: 1995, platform: 'PC-98 / DOS', genre: 'classic',
    url: pages + 'ApparedenGameArchive/', paths: ['', '', 'ja/', 'en/'], languages: '繁中 · 日本語 · EN',
    resource: { type: 'support', url: 'https://www.entergram.co.jp/support/faq_or.html' },
    names: ['天晴傳－伏龍之章', '天晴传－伏龙之章', 'あっぱれ伝 ～伏龍の章～', 'Appareden: The Sacrosanct Dragon'],
    developers: Array(4).fill('TGL'),
    summaries: [
      '由日本 TGL 製作。萬能屋幻斗和貓妖紅丸受一名臨終的武士所託，要把一封密書送到江戶。',
      '由日本 TGL 制作。万事屋幻斗和猫妖红丸受一名临终的武士所托，要把一封密信送到江户。',
      'TGLが開発した和風RPG。よろず屋の幻斗と化け猫のベニマルは、瀕死の侍から密書を託され、江戸へ向かう。',
      'Developed by TGL. A dying samurai asks Gento, a jack of all trades, and his talking cat Benimaru to deliver a secret message to Edo.'
    ]
  },
  {
    image: 'blast-intro.png', year: 2000, platform: 'PC', genre: 'school',
    url: pages + 'FightingBlastArchive/',
    resource: { type: 'bangumi', url: 'https://bgm.tv/subject/332806' },
    names: ['疾風少年隊', '疾风少年队', '疾風少年隊', 'The Fighting Blast'],
    developers: dynasty,
    summaries: [
      '漢堂國際資訊製作的校園喜劇。高天翔轉進綠原高中的第一天，就為了替白芸雁解圍，在校門口和風紀委員打了一架。',
      '汉堂国际资讯制作的校园喜剧。高天翔转进绿原高中的第一天，就为了替白芸雁解围，在校门口和风纪委员打了一架。',
      '漢堂国際資訊が手がけた学園コメディ。緑原高校に転入した初日、高天翔は白芸雁をかばって校門前で風紀委員とけんかになる。',
      'In this school comedy from Dynasty, Gao Tianxiang gets into a fight at the school gates on his first day when he stands up for Bai Yunyan.'
    ]
  },
  {
    image: 'tf1.webp', year: 2001, platform: 'PC', genre: 'srpg',
    url: pages + 'ThunderForceArchive/tf1/', keywords: 'TF1',
    resource: { type: 'bangumi', url: 'https://bgm.tv/subject/127419' },
    names: ['致命武力', '致命武力', '致命武力', 'Thunder Force'],
    developers: dynasty,
    summaries: [
      '由漢堂國際資訊製作。2050 年，興山建設的五名工人在工地遭到槍殺，公司雇用死神率領的第四小隊替他們報仇。',
      '由汉堂国际资讯制作。2050 年，兴山建设的五名工人在工地遭到枪杀，公司雇用死神率领的第四小队替他们报仇。',
      '漢堂国際資訊が開発。2050年、工事現場で作業員5人が射殺される。興山建設はその報復を死神率いる第4小隊に依頼する。',
      'Developed by Dynasty. In 2050, five workers are shot dead on a construction site. Their employer hires the Fourth Squad to avenge them.'
    ]
  },
  {
    image: 'tf2.jpg', year: 2002, platform: 'PC', genre: 'srpg',
    url: pages + 'ThunderForceArchive/tf2/', keywords: 'TF2',
    resource: { type: 'bangumi', url: 'https://bgm.tv/subject/86822' },
    names: ['致命武力2：重生', '致命武力2：重生', '致命武力2：重生', 'Thunder Force 2: Rebirth'],
    developers: dynasty,
    summaries: [
      '漢堂國際資訊製作的《致命武力》續作。沙耶發生多起失蹤案，死神率領第四小隊前往門諾島調查當地的「索魯」教團。',
      '汉堂国际资讯制作的《致命武力》续作。沙耶发生多起失踪案，死神率领第四小队前往门诺岛调查当地的“索鲁”教团。',
      '漢堂国際資訊が開発した『致命武力』の続編。沙耶で相次ぐ失踪事件の手がかりを求め、死神率いる第4小隊は門諾島の教団を調査する。',
      'In Dynasty’s sequel to Thunder Force, a series of disappearances in Saya leads the Fourth Squad to investigate a religious group on Menno Island.'
    ]
  }
];

const translatedGames = [
  {
    image: 'mardek.jpg', platform: 'Flash', genre: 'classic', year: 2007, endYear: 2010,
    url: pages + 'MARDEK-RPG-zh-TW/', guide: pages + 'MARDEK-RPG-zh-TW/guide.html',
    resource: { type: 'official', url: 'https://alorafane.com/games#:~:text=This%20was%20quite%20a%20hit' },
    names: Array(4).fill('MARDEK RPG'),
    developers: Array(4).fill('Pseudolonewolf'),
    translationDate: '2026-12-20',
    summaries: [
      '由 Pseudolonewolf 獨立製作。馬德克和好友多根到森林另一頭尋找墜落的流星，遇見了外星法師羅霍夫。',
      '由 Pseudolonewolf 独立制作。马德克和好友多根到森林另一头寻找坠落的流星，遇见了外星法师罗霍夫。',
      'Pseudolonewolfの個人制作。マーデックは親友と森の向こうへ流れ星を探しに行き、異星の魔法使いと出会う。',
      'Created by Pseudolonewolf. Mardek and his friend Deugan go looking for a fallen star beyond the forest and meet an alien wizard named Rohoph.'
    ]
  }
];
