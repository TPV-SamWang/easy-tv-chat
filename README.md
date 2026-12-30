# Orbit TV 助理

單一 HTML 檔案的電視端 LLM 聊天助理，給 Titan OS / TV 瀏覽器使用。

## 使用方式

1. 開啟網頁後進入「設定」畫面
2. 依序填入：
   - **Endpoint**（API 端點，例如 OpenRouter 或公司內部 LiteLLM）
   - **API Key**
   - 先點 **📋 列出模型**（或 OpenRouter 的 🔍 自動選免費模型）選擇要用的模型
   - 點 **測試連線** 確認可以正常呼叫
   - 最後點 **儲存設定**
3. 回到聊天畫面即可開始對話，支援語音輸入/輸出（Web Speech API）

> ⚠️ 若公司內部 API（例如 LiteLLM）只開放內網存取，同事必須在**公司內網或 VPN** 環境下才能正常使用；若自簽憑證，瀏覽器第一次連線可能會跳出憑證警告，需手動信任。

## 部署（Cloudflare Pages）

本資料夾已設定好給 Cloudflare Pages 自動部署：

- Build command：無（純靜態檔案）
- Build output directory：`/`（根目錄）
- 進入點：`index.html`

更新網頁內容後，`git push` 到遠端 repo，Cloudflare Pages 會自動重新部署。

## 本機測試

```bash
node orbit-server.cjs
# 或任何靜態伺服器，例如：
npx serve .
```

然後瀏覽器開 `http://localhost:3000`（或對應連接埠）。
