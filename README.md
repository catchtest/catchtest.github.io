# 蕭雲的遊戲資料館

直接開啟 [index.html](index.html) 即可預覽。保留整個目錄，讓圖片、字型、樣式與腳本能從相對路徑載入。首頁不需要網路、套件安裝或建置，前往各遊戲資料站時需要網路。

- [catalog.js](catalog.js) 管理遊戲資料和各站支援的語言與路徑。沒有在地化名稱時沿用英文遊戲名及開發者名稱。
- [locales.js](locales.js) 收錄每種語言的介面、分享文案與遊戲簡介。`summaries` 使用遊戲在 `catalog.js` 裡的 `id`。
- [portal.js](portal.js) 處理搜尋、檢視模式、語言與連結。切換語言會保留卡片、圖片、搜尋字串與檢視模式。
- [images.js](images.js) 管理首頁背景、封面與頁尾插圖。封面與頁尾接近畫面時才載入。
- 卡片和列表共用 [assets/games](assets/games) 的 WebP 封面。新增時請先裁成 16:9，再將寬度縮至最多 800 像素，較小的圖片保留原尺寸。
- [index.html](index.html) 另附停用 JavaScript 時的精簡連結。新增站點時可一併更新。

## 語言與分享

首頁支援繁體中文、簡體中文、日文、英文、韓文、西班牙文、俄文、法文、德文、巴西葡萄牙文、義大利文、越南文、波蘭文、捷克文。初次開啟時，依瀏覽器偏好順序選用第一個支援的語言。中文優先使用瀏覽器指定的繁體（Hant）或簡體（Hans），未指定時再依地區判斷。所有偏好都不相符時顯示繁中。

選單直接顯示目前語言。只有手動切換才會寫入 `localStorage` 的 `catchtest-language`，之後優先沿用。卡片或列表模式另存於 `catchtest-view`。若瀏覽器禁止儲存，當次仍可切換。

各語言共用 `https://catchtest.github.io/`。分享服務可直接讀取 [index.html](index.html) 裡的繁中摘要與 [1200 × 630 分享圖](assets/share.png)。切換語言時，瀏覽器會同步更新標題、摘要、語系和圖片說明。修改繁中分享文案時，請同步更新 `index.html` 與 `locales.js`。

## 遊戲資料

入口共收錄 9 個資料站、10 款遊戲，另有《MARDEK RPG》繁中翻譯版。《致命武力》兩代各自連到專屬頁面。《動物迷城》正式版由 Vercel 提供。各站優先連至當前語言的版本。繁簡中文可互相替代，其他情況依序使用英文或原站預設版本。

各區依遊戲原作首發年份從早到晚排列。可跨語言搜尋名稱、開發商、類型、年份和簡介。搜尋拉丁字母時可以省略重音符號。遊戲卡片上的公司以開發者為準，個人作品則列原作者。

使用頁首導覽前往其他區塊時，若目標區塊沒有符合的遊戲，會自動清除搜尋並顯示全部遊戲。目標區塊已有符合的遊戲時，會保留搜尋條件。

點擊封面或遊戲名稱會開啟資料站或翻譯作品。開發者名稱旁有 ↗ 時，可另開遊戲官方頁面。沒有官網時，改連維基百科或 Bangumi 社群 Wiki。兩者皆無則顯示純文字。這些連結由 `catalog.js` 的 `resource` 欄位設定，`url` 為預設網址，`zh` 可指定中文版網址。

### 遊戲簡介參考資料

每則簡介先介紹製作公司或獨立作者，再簡述故事開端。各語言版本沿用遊戲中的人名與地名。

| 遊戲 | 查核重點與出處 |
| --- | --- |
| 亞里斯王物語 | [Gust 20 週年報導](https://www.inside-games.jp/article/2013/11/06/71769.html)介紹首部作品。身世與生日見[原作序章](https://catchtest.github.io/AressGameArchive/story/)。 |
| 天晴傳－伏龍之章 | 幻斗與紅丸受託送信的經過見[繁中攻略](https://chiuinan.github.io/game/game/intro/ch/c11/orfd.htm)、[原作對白](https://catchtest.github.io/ApparedenGameArchive/flow/)與[英譯團隊介紹](https://46okumen.com/projects/appareden-fukuryuu-no-shou/)。 |
| 天地劫：神魔至尊傳 | [巴哈姆特作品頁](https://acg.gamer.com.tw/acgDetail.php?s=17057)與[系列沿革](https://zh.wikipedia.org/zh-tw/天地劫系列)記載發行順序。殷劍平與封寒月相識的經過見[第一幕「因緣」的戰前對話](https://catchtest.github.io/TdjArchive/stages/)。 |
| 疾風少年隊 | [巴哈姆特作品頁](https://acg.gamer.com.tw/acgDetail.php?s=17000)介紹綠原高中。校門口的衝突出自[轉學的第一天](https://catchtest.github.io/FightingBlastArchive/story/)。 |
| 致命武力 | [巴哈姆特作品頁](https://acg.gamer.com.tw/acgDetail.php?s=2180)介紹時代背景，興山建設的委託見[第一關「黑色制裁」](https://catchtest.github.io/ThunderForceArchive/tf1/story/detail/?id=mission-1)。 |
| 致命武力2：重生 | 第四小隊的續作見[巴哈姆特報導](https://gnn.gamer.com.tw/detail.php?sn=2680)與[作品介紹](https://bgm.tv/subject/86822)，門諾島失蹤案見[第一關簡報](https://catchtest.github.io/ThunderForceArchive/tf2/story/detail/?id=mission-1)。 |
| 女神戰記：負罪者 | [任天堂 DS 作品介紹](https://www.nintendo.co.jp/ds/software/yvpj/index.html)列出開發團隊，威爾弗雷德向女武神復仇的原因見[劇情梗概](https://en.wikipedia.org/wiki/Valkyrie_Profile:_Covenant_of_the_Plume)。 |
| 蒼空解放 | [巴哈姆特試玩](https://gnn.gamer.com.tw/detail.php?sn=124909)、[SEGA PLAYHEART 作品介紹](https://sega-playheart.co.jp/service/smartphone/#:~:text=蒼空のリベラシオン)與[共同開發報導](https://gamebiz.jp/news/160680)可核對羅蘭出征的原因與開發團隊。 |
| 動物迷城 | 雙主角身分見[發行商介紹](https://www.spiralupgames.com/projects/back-to-the-dawn)，角色譯名依 [PC 版繁中商店頁](https://store.steampowered.com/app/1735700/Back_to_the_Dawn/?l=tchinese)。 |
| Underkeep | [Rake in Grass 官網](https://www.rakeingrass.com/game_underkeep.php)介紹四人冒險隊。匿名求助信與矮人遠征隊見[世界觀與劇情介紹](https://underkeep.cz/en/guide/getting-started/world-and-story/)。 |
| MARDEK RPG | [作者作品集](https://alorafane.com/games)與 [Steam 介紹](https://store.steampowered.com/app/1302990/MARDEK/)說明創作靈感與三章的故事。 |

## 圖片快取

直接開啟 `file://` 時只讀本機檔案。使用 HTTPS 或 localhost 時，優先從入口網站專用的 Cache Storage 讀取圖片。快取被停用或清除時，仍可從原始網址取得圖片。其他專案的快取與 Service Worker 不受影響。

替換圖片時，將 [images.js](images.js) 中對應的版本更新為檔案 SHA-256 的前 12 個十六進位字元。例子使用 PowerShell，執行位置為網站根目錄。

```powershell
(Get-FileHash -LiteralPath 'assets/nightfall.webp' -Algorithm SHA256).Hash.Substring(0, 12).ToLowerInvariant()
```

## 圖片出處

遊戲圖片與商標歸各權利人所有。卡片使用遊戲宣傳素材、盒裝插畫及原作畫面，連結指向非官方遊戲資料站及翻譯作品。

| 遊戲 | 素材 |
| --- | --- |
| 蒼空解放 | [預約 Top 10 宣傳圖](https://yoyaku-top10.jp/apps/MTQ1OQ) |
| 動物迷城 | [Steam 商店宣傳圖](https://store.steampowered.com/app/1735700/) |
| 天地劫：神魔至尊傳 | [巴哈姆特作品頁](https://acg.gamer.com.tw/acgDetail.php?s=17057)的[角色群像](https://p2.bahamut.com.tw/B/2KU/72/0000051672.JPG) |
| Underkeep | [Steam 商店宣傳圖](https://store.steampowered.com/app/2411200/) |
| 女神戰記：負罪者 | [Nintendo DS 英文版盒繪](https://catchtest.github.io/ValkyrieProfileCotPArchive/assets/images/nds-cover.webp) |
| 亞里斯王物語 | [LaunchBox 日版盒繪](https://gamesdb.launchbox-app.com/games/images/137637-the-story-of-king-aress) |
| 天晴傳－伏龍之章 | [LaunchBox 日版盒繪](https://gamesdb.launchbox-app.com/games/images/106062-appareden-fukuryuu-no-shou) |
| 疾風少年隊 | [遊戲原版片頭](https://catchtest.github.io/FightingBlastArchive/assets/videos/story/logo.mp4)第 57.4 秒的雙人畫面 |
| 致命武力 | [原作桌布](https://catchtest.github.io/ThunderForceArchive/tf1/assets/images/wallpaper.webp) |
| 致命武力2：重生 | [原作桌布](https://catchtest.github.io/ThunderForceArchive/tf2/assets/images/wallpapers/original-11.jpg) |
| MARDEK RPG | [Steam 商店宣傳圖](https://store.steampowered.com/app/1302990/) |

## AI翻譯遊戲

《MARDEK RPG》第一至三章由 [Pseudolonewolf](https://www.kongregate.com/en/games/pseudolonewolf/mardek-rpg-chapter-1) 創作，[Flash 原版於 2007 至 2010 年間發布](https://alorafane.com/games)。[繁中版](https://github.com/catchtest/MARDEK-RPG-zh-TW)於 [2026 年 12 月 20 日首次部署成功](https://api.github.com/repos/catchtest/MARDEK-RPG-zh-TW/deployments/8704515580/statuses)。

## 字型

字型採用 [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font) 和 [Space Grotesk](https://github.com/floriankarsten/space-grotesk) 子集，授權文件保留於 [assets/fonts](assets/fonts)。

標題使用 12 格的 Fusion Pixel。兩行字級各自依裝置像素比例取整，讓每一格盡量對齊螢幕像素。

## 首頁背景

[assets/dusk.webp](assets/dusk.webp) 使用內建 ImageGen 生成並轉存 WebP。以下為生成提示詞。

```text
Use case: stylized-concept
Asset type: full bleed panorama for the top of a personal retro video game archive website.
Primary request: An exquisitely hand-crafted panoramic 16-bit pixel art landscape in the blue hour, a nostalgic and beautiful fantasy RPG world, like a lost 1990s game title screen background. Make this extremely wide 3:1 aspect ratio, landscape. It must be a single edge-to-edge scene without any text or UI whatsoever.
Composition: the LEFT 42% is quiet negative space for future title typography, mostly dark navy indigo sky with a scattering of tiny bright pixel stars and subtle distant mountain layers, no subject there. On the RIGHT at x=74%, y=46%, a very charming luminous medieval castle with many tall delicate spires, flags, arched windows glowing golden, a cluster of houses built into a forested mountain crag, a long arched aqueduct bridge on the right. A beautiful sapphire river winds below through a vast valley of misty layers. A thin bright crescent moon in the dusky sky near the castle, a subtle shooting star streak. Wispy lit lavender, pink and peach horizontal clouds glow near the horizon behind the castle, with the last sunset at the mountains. A tiny solitary pixel adventurer with a fluttering rust red cape seen from behind on a pine-framed overlook at x=57%, y=70% looking to the castle. Silhouetted layered evergreens and tiny wildflowers low across the base, fading to near-black navy at bottom. The scene is painterly in depth but everything is made of very crisp square pixel clusters, intentional tiny details, clean contours, strong silhouettes, deliberate pixel dithering, visible chunky pixel stairsteps in shapes, no anti-alias. Wondrous, inviting sense of discovery. Dominant colors midnight navy, lapis blue, vivid periwinkle, violet, with restrained peach and warm gold accents.
No text, no lettering, no logos, no frame, no mockup, no borders, no black bars, no UI, no 3D, no photography.
```

## 頁尾插圖

[assets/nightfall.webp](assets/nightfall.webp) 由內建 ImageGen 生成並轉存 WebP。以下為生成提示詞。

```text
Use case: stylized-concept
Asset type: a 3:1 ultrawide edge-to-edge decorative website footer banner for a personal retro fantasy video game archive. Illustration only.
Primary request: A quiet midnight save point in a finely crafted 16-bit pixel art JRPG. At the exact horizontal center a small brown-haired traveler in a rust-red cloak rests by a tiny campfire on a grassy ledge, seen from behind, gazing over a still moonlit blue lake. A few stray golden embers drift into the air. A distant little castle with glowing windows and slender towers rests across the lake slightly to the right. Pine silhouettes recede into layers of indigo mountains and a star-dusted midnight sky.
Composition: Very wide and pulled back. Use the middle horizontal band of the picture for the main features, camper and fire centered near x=50%, y=60% and together occupying only about 13% of the canvas width. The lake reflects quiet scattered gold and periwinkle lights. Dark pine glades at both ends. The top fades to very dark navy and the foreground bottom quarter is deep midnight ink shadow, ideal for overlaying footer text later. No bright details near the bottom or edges.
Style: charming, luminous, precise hand-placed square pixels at a consistent scale, stepped contours, rich clusters and gentle dithering, limited palette of deep ink navy, indigo, violet-blue, cornflower, a few warm gold-orange highlights from the fire and distant windows. Peaceful feeling of journey's end. No text, lettering, logos, interface, boxes, frames, borders, 3D or photorealism.
```
