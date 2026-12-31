/**
 * Biology Master AI Solver — Cloudflare Worker (Google Gemini).
 * Required secret: GEMINI_API_KEY
 * Optional vars: GEMINI_MODEL, ALLOWED_ORIGIN
 * Never expose the provider key in browser code.
 */
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "https://ya20091212.github.io";
    const headers = {
      "Access-Control-Allow-Origin": origin === allowed ? origin : "null",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return new Response(JSON.stringify({
        ok: true,
        configured: Boolean(env.GEMINI_API_KEY),
        model: env.GEMINI_MODEL || "gemini-2.5-flash"
      }), { status: 200, headers });
    }
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
    if (origin !== allowed) return new Response(JSON.stringify({ error: "Origin not allowed" }), { status: 403, headers });
    if (!env.GEMINI_API_KEY) return new Response(JSON.stringify({ error: "Worker 尚未設定 GEMINI_API_KEY secret。" }), { status: 500, headers });
    try {
      const body = await request.json();
      const task = body.task === "teacher-notes-analysis" ? "teacher-notes-analysis" : body.task === "unit-exam" ? "unit-exam" : "solve";
      const question = String(body.question || "").slice(0, 16000);
      const notes = String(body.notes || "").slice(0, 42000);
      const unit = String(body.unit || "高中自然科學").slice(0, 120);
      const subject = String(body.subject || "生物").slice(0, 40);
      const mode = body.mode === "hint" ? "hint" : "full";
      const image = typeof body.image === "string" && /^data:image\/(png|jpeg|webp);base64,/.test(body.image) && body.image.length <= 7000000 ? body.image : null;
      if (task === "teacher-notes-analysis" && !notes.trim()) return new Response(JSON.stringify({ error: "請先匯入並確認老師的筆記內容。" }), { status: 400, headers });
      if (task === "unit-exam" && !question.trim()) return new Response(JSON.stringify({ error: "請提供本單元教材內容。" }), { status: 400, headers });
      if (task === "solve" && !question && !image) return new Response(JSON.stringify({ error: "請提供題目文字或圖片。" }), { status: 400, headers });
      if (body.image && !image) return new Response(JSON.stringify({ error: "圖片格式不支援或檔案太大，請改用 PNG、JPG 或 WebP，並縮小圖片。" }), { status: 413, headers });
      let prompt;
      if (task === "teacher-notes-analysis") {
        prompt = "你是 Biology Master 的高中生物命題分析助教。學生程度為台灣高中進階／科學班。請只根據提供的老師筆記分析，不可假稱知道老師真正的命題意圖，也不可把推測說成確定。請回傳純 JSON，不要 Markdown code fence，格式為：{\"overview\":string,\"priorityTopics\":[{\"topic\":string,\"priority\":\"high|medium|low\",\"evidence\":string,\"whyItMatters\":string}],\"teacherPatterns\":[string],\"likelyQuestionStyles\":[string],\"practiceQuestions\":[{\"question\":string,\"choices\":[string,string,string,string],\"answer\":0,\"explanation\":string,\"topic\":string,\"difficulty\":\"basic|intermediate|advanced\"}]}。產生 8 道原創四選一題，題目需仿照筆記中反覆出現的觀念、比較方式、因果鏈、圖表／實驗推理；不要照抄筆記句子。答案索引從 0 開始。每一題都要有可驗證的解析。若筆記內容不足以支持 8 題，少出題並在 overview 說明。優先抓出老師重複強調、反覆比較、特別標示、步驟流程及例外條件。\n筆記內容：\n" + notes;
      } else if (task === "unit-exam") {
        prompt = "你是嚴謹的高中生物命題老師。請依照提供的單元教材，產生 10 道原創四選一測驗，涵蓋核心概念、易錯觀念、機制因果、實驗或資料判讀，難度由基礎到進階。不得超出教材或捏造科學事實。請只回傳純 JSON，不要 Markdown code fence，格式為：{\"title\":string,\"coverage\":[string],\"questions\":[{\"question\":string,\"choices\":[string,string,string,string],\"answer\":0,\"explanation\":string,\"topic\":string,\"difficulty\":\"basic|intermediate|advanced\"}]}。答案索引從 0 開始，每題需有完整解析。\n單元：" + unit + "\n教材：\n" + question;
      } else {
        const guidance = mode === "hint"
          ? "先給提示與關鍵觀念，不要直接公布最後答案。分段引導學生推理，最後列出自我檢查步驟。"
          : "提供完整詳解：辨識考點與已知條件、建立觀念或公式、逐步推導或計算並保留單位、明確給答案、指出常見陷阱與驗算方式。資訊不足或圖片看不清楚時明確指出，不可捏造。";
        prompt = "你是 Biology Master 的高中自然科學解題助教。學生程度為台灣高中進階／科學班。\n科目：" + subject + "\n學習單元：" + unit + "\n" + guidance + "\n生物題請使用正確解剖、生理、細胞與遺傳術語；數學、物理、化學題請逐步說明推理、公式與單位。不要虛構題目未提供的數據。若圖片資訊不足，先指出需要補充的部分。\n\n題目：\n" + question;
      }
      const parts = [{ text: prompt }];
      if (image) {
        const match = image.match(/^data:(image\/(?:png|jpeg|webp));base64,(.+)$/);
        parts.push({ inline_data: { mime_type: match[1], data: match[2] } });
      }
      const model = env.GEMINI_MODEL || "gemini-2.5-flash";
      const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(env.GEMINI_API_KEY), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: "你是嚴謹、耐心的繁體中文高中自然科學解題助教。題目有歧義時說明歧義，不編造來源或數據。答案需分段清楚，必要時列出公式與單位。" }] },
          contents: [{ role: "user", parts }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 8192, ...(task === "solve" ? {} : { responseMimeType: "application/json" }) }
        })
      });
      const result = await upstream.json();
      if (!upstream.ok) return new Response(JSON.stringify({ error: result?.error?.message || "Gemini API request failed" }), { status: upstream.status, headers });
      const answer = (result?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("\n").trim();
      if (!answer) return new Response(JSON.stringify({ error: "AI 回應沒有文字內容，可能是模型安全限制或輸出被截斷。" }), { status: 502, headers });
      return new Response(JSON.stringify({ answer }), { headers });
    } catch (error) {
      return new Response(JSON.stringify({ error: error?.message || "Unexpected Worker error" }), { status: 500, headers });
    }
  }
};
