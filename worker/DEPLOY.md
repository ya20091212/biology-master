# Biology Master AI Worker 部署指南

本 Worker 將 Biology Master 靜態網站安全地連接至 Gemini。**Gemini API Key 只能存放在 Cloudflare Secret，不能寫入 HTML、JavaScript、wrangler.toml 或 GitHub。**

## 方法 A：Cloudflare Dashboard（不需要安裝工具）

1. 登入 Cloudflare，進入 **Workers & Pages**。
2. 選擇 **Create application → Create Worker**，建立 Worker，名稱建議使用 `biology-master-ai`。
3. 建立後進入 Worker 的 **Edit code**。
4. 將本資料夾中的 `ai-solver-cloudflare.js` 全文貼入編輯器，儲存並部署（Deploy）。
5. 進入 Worker 的 **Settings → Variables and Secrets**。
6. 新增以下設定：
   - **Secret**：名稱 `GEMINI_API_KEY`，值填入 Google AI Studio 產生的 Gemini API Key。
   - **Text variable**：名稱 `ALLOWED_ORIGIN`，值為 `https://ya20091212.github.io`。
   - **Text variable（可選）**：名稱 `GEMINI_MODEL`，值為 `gemini-2.5-flash`。
7. 儲存變更並重新部署 Worker。

## 方法 B：Wrangler CLI

在本資料夾執行：

```bash
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

執行 secret 指令時，依提示貼上 API Key。不要把 Key 寫進任何專案檔案。部署設定已放在 `wrangler.toml`。

## 驗證部署

部署後，Cloudflare 會提供類似以下格式的網址：

`https://biology-master-ai.<你的 Cloudflare 子網域>.workers.dev`

先開啟健康檢查網址（在 Worker 網址後加上 `/health`）：

- `ok: true`：Worker 已成功部署並能回應。
- `configured: true`：Worker 已讀取到 Gemini API Key Secret。
- `configured: false`：Worker 已部署，但尚未設定 Secret；請回到 Variables and Secrets 新增 `GEMINI_API_KEY` 並重新部署。

健康檢查只回報是否已設定，不會顯示或傳回 API Key。

## 連接 Biology Master

1. 複製 Worker 的根網址（**不要加上 `/health`**）。
2. 開啟 Biology Master → Study Desk → **AI 服務連線設定**。
3. 將根網址貼入 Worker 網址欄位並儲存。
4. 使用一題文字題測試，再測試圖片題。

若網站仍顯示未連線，先確認儲存的是根網址且網址以 `https://` 開頭、網域為 `.workers.dev`。若 Worker 已通過健康檢查但題目測試失敗，再依畫面顯示的錯誤訊息排查 Gemini Secret、模型或 API 配額。

## 安全與權限

- 不要將 API Key 傳給任何人，也不要貼到 ChatGPT 對話或 GitHub。
- `ALLOWED_ORIGIN` 僅允許 Biology Master 的 GitHub Pages 網域呼叫。
- Gemini API 的使用量、配額及可能費用依 Google AI 帳戶設定為準。
