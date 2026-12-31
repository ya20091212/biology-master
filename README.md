# Biology Master V8｜高中進階雙語生物學習平台

以中文建立高中進階與科學班程度的生物觀念，再透過英文術語、定義與選擇題訓練英文考試閱讀力。

## 網站內容
- 25 個主題單元，依照完整課程順序涵蓋細胞、代謝、遺傳、植物生殖、基因調控、生物科技、消化、人體生理、植物生理、演化與生態
- 第 9 單元：植物的生殖、發育與世代交替；第 10 單元：基因表現調控與表觀遺傳；第 11 單元：生物科技；第 12 單元：消化與營養吸收
- V8 編輯式介面、雙語術語庫、概念先備圖、互動教材、學習進度與跨版本備份遷移
- 中文觀念說明、English key terms、圖表與章節複習
- 英文生物練習題，附即時作答回饋與中文解析
- 分單元中英術語庫，支援搜尋
- 響應式版面，支援手機、平板與桌面瀏覽
- 考前重整中心：25 個單元各自提供 60 分鐘複習架構、核心概念與易錯觀念；可透過 Gemini Worker 依單元教材生成專屬測驗
- 老師筆記 AI 分析：匯入課堂筆記後，依筆記內容歸納高頻概念、命題形式並產生原創仿考題（分析結果屬推估，非教師實際命題保證）
- 自訂番茄鐘：專注 1–180 分鐘、休息 1–60 分鐘，設定保存在目前瀏覽器

## 使用方式
開啟網站後，可從首頁進入課程、題庫、術語庫、學習中心與 Study Desk。課程資料與學習中心使用相同的 25 單元編號。

## GitHub Pages 部署
1. 開啟 repository 的 **Settings → Pages**。
2. 在 **Build and deployment** 中，Source 選 **Deploy from a branch**。
3. Branch 選 **main**，資料夾選 **/(root)**，按 **Save**。
4. 等待 GitHub Pages 完成部署。

網站網址： https://ya20091212.github.io/biology-master/

本網站為學習輔助教材，請搭配課本、課堂內容及可信賴的學術資料複習。內容持續增修中。


## Study Desk 與 AI 解題

Study Desk 可在瀏覽器本機擷取 PDF、DOCX、PPTX、TXT／Markdown 文字、對圖片執行 OCR、編修筆記與輸出 PDF。練習題與學習進度目前儲存在使用者目前瀏覽器的 localStorage；清除網站資料或更換裝置不會自動同步。V8 將 V4 的 23 單元進度遷移至新 25 單元索引，匯出備份版本為 V5。

### 啟用 AI 解題服務

AI 解題、老師筆記分析與單元測驗生成共用同一個 Cloudflare Worker。若要使用新增的分析／命題功能，請將最新版本的 `worker/ai-solver-cloudflare.js` 更新至 Worker，再設定 `GEMINI_API_KEY` Secret。網站不會把 API Key 儲存在前端。

GitHub Pages 是靜態網站，不能安全地保存 Gemini API Key。AI 解題介面需要一個伺服器端 Worker：

1. 在 Cloudflare 建立 Worker，將專案中的 `worker/ai-solver-cloudflare.js` 貼入 Worker 編輯器並部署。
2. 在 Worker 的 Settings → Variables and Secrets 新增 Secret：`GEMINI_API_KEY`，值填入自己的 Google AI Studio API Key。不要將 Key 放入前端程式或公開 GitHub 檔案。
3. 新增一般變數 `ALLOWED_ORIGIN`，設為 `https://ya20091212.github.io`。可選擇設定 `GEMINI_MODEL`；預設模型為 `gemini-2.5-flash`。
4. 複製 Worker 的 HTTPS 網址，回到網站 Study Desk → AI 服務連線設定，貼上並儲存。
5. 使用題目文字或照片測試。API 使用量與費用依 Google AI 帳戶設定計算。

Worker 範本使用 Gemini `generateContent` API。AI 回答仍需核對教材、單位與推導。
