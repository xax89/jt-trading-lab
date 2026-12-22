# JT Trading Lab 交易研究室

[開啟網站](https://xax89.github.io/jt-trading-lab/) · [經典精讀](https://xax89.github.io/jt-trading-lab/#classics) · [跨書對讀](https://xax89.github.io/jt-trading-lab/#compare) · [互動實驗室](https://xax89.github.io/jt-trading-lab/#labs)

繁體中文投資閱讀網站。從 12 本經典的全書導言、48 篇主題導讀與自測開始，延伸到全球市場、交易基礎、交易心理學與互動實驗。書庫索引收錄 100 筆書目與 5 份教材。導讀依所讀版本選取相關章節，案例與解題說明由本站編寫。站內未提供書籍全文、教材原件或下載服務。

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
- `src/prefaces.txt` 每本一列。`src/reading.txt` 每本四列。`src/answers.txt` 依導讀順序對應題解。各列使用直線分隔符號。
- `src/markets.txt`、`src/mind.txt`、`src/knowledge.txt` 分別保存市場、心理與基礎教材。`src/sources.json` 收錄查證連結。
- `src/lab.js` 包含教學試算。`src/Sim.jsx` 處理輸入、圖表、報價、回放與自測。實驗僅供教育，不連線交易，假設與限制列在各實驗中。
- 進度、筆記、收藏、最近瀏覽和主題由瀏覽器 localStorage 儲存。網站沒有帳號、雲端同步或分析追蹤。相同瀏覽器與來源的網站共用儲存空間，資料鍵使用本站專用名稱。換裝置前可在「本機資料」匯出 JSON，匯入時合併紀錄。

## 圖像和行情

書封與裝飾為本站繪製的示意圖。人物照片來自 Wikimedia Commons，個別作者、檔案頁與授權記錄於 [圖片清單](src/pictures.json) 及各人物頁。未收錄照片者顯示姓名縮寫。

市場底圖由 [World Atlas](https://github.com/topojson/world-atlas) 的陸地資料投影並簡化，保留[授權聲明](public/world-atlas-license.txt)。歷史行情取自[臺灣證券交易所股價指數歷史資料](https://www.twse.com.tw/zh/indices/taiex/mi-5min-hist.html)，涵蓋 2020 年 3 月、2022 年 8 月、2024 年 8 月。回放採固定樣本，不連接即時行情。
