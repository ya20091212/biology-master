/**
 * Biology Master AI Solver — Cloudflare Worker template.
 * Deploy as a Cloudflare Worker and add OPENAI_API_KEY as a Worker secret.
 * Optional vars: OPENAI_MODEL (default gpt-4.1-mini), ALLOWED_ORIGIN.
 * Never put the API key in browser JavaScript.
 */
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "*";
    const corsOrigin = allowed === "*" || origin === allowed ? (allowed === "*" ? "*" : origin) : "";
    const headers = { "Access-Control-Allow-Origin": corsOrigin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers });
    if (!corsOrigin) return Response.json({ error: "Origin not allowed" }, { status: 403, headers });
    if (!env.OPENAI_API_KEY) return Response.json({ error: "Worker 尚未設定 OPENAI_API_KEY secret。" }, { status: 500, headers });
    try {
      const body = await request.json();
      const question = String(body.question || "").slice(0, 16000);
      const unit = String(body.unit || "高中自然科學").slice(0, 120);
      const mode = body.mode === "hint" ? "hint" : "full";
      const image = typeof body.image === "string" && /^data:image\/(png|jpeg|webp);base64,/.test(body.image) ? body.image.slice(0, 9000000) : null;
      if (!question && !image) return Response.json({ error: "請提供題目文字或圖片。" }, { status: 400, headers });
      const guidance = mode === "hint" ? "先給提示與關鍵觀念，不要直接公布最後答案。分段引導學生推理，最後列出自我檢查步驟。" : "提供完整詳解：辨識考點與已知條件、建立觀念或公式、逐步推導或計算並保留單位、明確給答案、指出常見陷阱與驗算方式。資訊不足或圖片看不清楚時明確指出，不可捏造。";
      const prompt = "你是 Biology Master 的高中自然科學解題助教。學生程度為台灣高中進階／科學班。主要使用繁體中文，必要時附英文專有名詞。\n學習單元：" + unit + "\n" + guidance + "\n若是生物題，使用正確解剖、生理、細胞與遺傳術語；若是數學、物理或化學題，逐步說明推理與單位。不要虛構題目未提供的數據。\n\n題目：\n" + question;
      const content = [{ type: "text", text: prompt }];
      if (image) content.push({ type: "image_url", image_url: { url: image, detail: "high" } });
      const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-4.1-mini", temperature: 0.2, messages: [{ role: "system", content: "你是嚴謹、耐心的繁體中文高中自然科學解題助教。題目有歧義時說明歧義，不編造來源或數據。" }, { role: "user", content }] })
      });
      const result = await upstream.json();
      if (!upstream.ok) return Response.json({ error: result?.error?.message || "AI provider request failed" }, { status: upstream.status, headers });
      const answer = result?.choices?.[0]?.message?.content;
      if (!answer) return Response.json({ error: "AI 回應沒有文字內容。" }, { status: 502, headers });
      return Response.json({ answer }, { headers });
    } catch (error) { return Response.json({ error: error?.message || "Unexpected worker error" }, { status: 500, headers }); }
  }
};