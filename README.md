# JT Trading Lab 交易研究室

[開啟網站](https://xax89.github.io/jt-trading-lab/) · [經典精讀](https://xax89.github.io/jt-trading-lab/#classics) · [跨書對讀](https://xax89.github.io/jt-trading-lab/#compare) · [互動實驗室](https://xax89.github.io/jt-trading-lab/#labs)

繁體中文投資閱讀網站。12 本經典各有全書導言、依所讀版本編排的逐章精讀和四篇跨章導讀。共 272 個精讀單元與 48 篇主題導讀，另有全球市場、交易基礎、交易心理學與互動實驗。書庫索引收錄 100 筆書目與 5 份教材。精讀筆記、案例與解題說明由本站編寫。站內未提供書籍全文、教材原件或下載服務。

## 如何閱讀

由「經典精讀」選書，在目錄搜尋章節或只看未讀。每節先解釋原書的案例和核心觀念，接著以三步推導拆開前提、計算過程與限制。推導中的試算為本站教學假設。章內可跳至案例、推導、自測與跨書對讀，搜尋也包含案例與推導全文。另有「讀深一層」、「回到原書」、情境自測、延伸實驗與跨書對讀。選取「完成並繼續」時才會記錄完成，也可單獨標記。逐章精讀與原有主題導讀各自計算進度。原導讀的網址、筆記與收藏鍵維持不變。

精讀單元依各書結構包含正文、講次、專訪及部分附錄，不把出版說明、推薦序與致謝逐篇算入。

| 書名 | 單元數 | 書名 | 單元數 |
| --- | ---: | --- | ---: |
| 漫步華爾街 | 17 | 證券分析 | 53 |
| 投資金律 | 19 | 投資最重要的事 | 21 |
| 致富心態 | 21 | 股票作手回憶錄 | 25 |
| 金融怪傑 | 24 | 窮查理的普通常識 | 21 |
| 債務危機 | 13 | 一口氣搞懂原物料商品 | 22 |
| 財報就像一本故事書 | 14 | 持續買進 | 22 |

[漫步華爾街第四章](https://xax89.github.io/jt-trading-lab/#chapter/48/4) · [證券分析上下冊目錄](https://xax89.github.io/jt-trading-lab/#book/74) · [債務危機的 48 場危機索引](https://xax89.github.io/jt-trading-lab/#chapter/15/12)

## 本機開發

使用支援 Vite 7 的 Node.js 版本，建議 Node.js 22.12 以上。

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

原始碼放在 main 分支。建置後將 dist 的內容發布到 gh-pages 分支根目錄，保留 .nojekyll。路由使用網址片段，直接開啟書籍和導讀連結即可。

## 編輯索引

- `src/books.json` 保存書目、分類和閱讀提示。`src/data.js` 整合選書、人物、雙語詞條與對讀關係。
- `src/chapters/index.json` 記錄各書的章次、標題和分部，`landmarks.json` 提供同序的回讀提示。`src/chapters/<書號>.txt` 每個單元一列，欄位依次為導讀編號與實驗代號、正文、延伸分析、情境題、解析。以 `|` 分隔欄位，例如 `1value` 對應本書第 1 篇主題導讀與估值實驗。
- `src/study/<書號>.txt` 依同一目錄逐行編寫，每行以 `|` 分成核心問題、書中觀念與案例、推導第一步、第二步、第三步。案例內以 `~` 分段。既有雙語詞條和人物依原索引保留，新詞條附加於末尾，以維持舊連結與收藏。
- `src/chapters.js` 整合筆記與來源。`src/parallel.js` 記錄跨書問題與連結。`src/chapters/cases.json` 收錄危機地點、起訖年和分類。逐章網址使用 `#chapter/書號/單元序號`，導讀使用 `#read/書號/導讀編號`。序號從 1 起算，變更順序須同步遷移使用者紀錄。
- `src/prefaces.txt` 每本一列。`src/reading.txt` 每本四列。`src/answers.txt` 依導讀順序對應題解。各列使用直線分隔符號。
- `src/markets.txt`、`src/mind.txt`、`src/knowledge.txt` 分別保存市場、心理與基礎教材。`src/sources.json` 收錄查證連結。
- `src/lab.js` 包含教學試算。`src/Sim.jsx` 處理輸入、圖表、報價、回放與自測。實驗僅供教育，不連線交易，假設與限制列在各實驗中。
- 進度、筆記、收藏、最近瀏覽和主題由瀏覽器 localStorage 儲存。網站沒有帳號、雲端同步或分析追蹤。相同瀏覽器與來源的網站共用儲存空間，資料鍵使用本站專用名稱。換裝置前可在「本機資料」匯出 JSON，匯入時合併紀錄。

## 圖像和行情

書封與裝飾為本站繪製的示意圖。人物照片來自 Wikimedia Commons，個別作者、檔案頁與授權記錄於 [圖片清單](src/pictures.json) 及各人物頁。未收錄照片者顯示姓名縮寫。

市場底圖由 [World Atlas](https://github.com/topojson/world-atlas) 的陸地資料投影並簡化，保留[授權聲明](public/world-atlas-license.txt)。歷史行情取自[臺灣證券交易所股價指數歷史資料](https://www.twse.com.tw/zh/indices/taiex/mi-5min-hist.html)，涵蓋 2020 年 3 月、2022 年 8 月、2024 年 8 月。回放採固定樣本，不連接即時行情。
