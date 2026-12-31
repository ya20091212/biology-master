# Biology Master｜高中生物雙語複習

以中文建立高中進階與科學班程度的生物觀念，再透過英文術語、定義與選擇題訓練英文考試閱讀力。

## 網站內容
- 25 個主題單元，涵蓋細胞、代謝、遺傳、分子生物學、植物與動物生理、人體恆定、免疫、演化及生態等內容
- 中文觀念說明、English key terms、圖表與章節複習
- 英文生物練習題，附即時作答回饋與中文解析
- 分單元中英術語庫，支援搜尋
- 響應式版面，支援手機、平板與桌面瀏覽

## 使用方式
開啟網站後，可從核心單元展開複習內容、搜尋單元與術語，並完成英文測驗。

## GitHub Pages 部署
1. 開啟 repository 的 **Settings → Pages**。
2. 在 **Build and deployment** 中，Source 選 **Deploy from a branch**。
3. Branch 選 **main**，資料夾選 **/(root)**，按 **Save**。
4. 等待 GitHub Pages 完成部署。

網站網址： https://ya20091212.github.io/biology-master/

本網站為學習輔助教材，請搭配課本、課堂內容及可信賴的學術資料複習。內容持續增修中。


## Study Desk 與 AI 解題

Study Desk 可在瀏覽器本機擷取 PDF、DOCX、PPTX、TXT／Markdown 文字、對圖片執行 OCR、編修筆記與輸出 PDF。練習題目前儲存在使用者目前瀏覽器的 localStorage；清除網站資料或更換裝置不會自動同步。

### 啟用 AI 解題服務

GitHub Pages 是靜態網站，不能安全地保存 OpenAI API Key。AI 解題介面需要一個伺服器端 Worker：

1. 在 Cloudflare 建立 Worker，將專案中的 `worker/ai-solver-cloudflare.js` 貼入 Worker 編輯器並部署。
2. 在 Worker 的 Settings → Variables and Secrets 新增 Secret：`OPENAI_API_KEY`，值填入自己的 API Key。不要將 Key 放入前端程式或公開 GitHub 檔案。
3. 新增一般變數 `ALLOWED_ORIGIN`，設為 `https://ya20091212.github.io`。可選擇設定 `OPENAI_MODEL`。
4. 複製 Worker 的 HTTPS 網址，回到網站 Study Desk → AI 服務連線設定，貼上並儲存。
5. 使用題目文字或照片測試。API 使用量與費用依 API 帳戶設定計算。

Worker 範本預設使用 OpenAI Chat Completions 相容介面及 `gpt-4.1-mini`；若模型不可用，可在 Worker 的 `OPENAI_MODEL` 變數改成帳戶可用的模型。AI 回答仍需核對教材、單位與推導。
