/* Biology Master V11 — focused curriculum, depth-state repair and standalone handouts. */
(() => {
  "use strict";
  const reader = document.getElementById("reader");
  if (!reader) return;

  let lastUnit = "";
  const unitKey = () => {
    const heading = reader.querySelector(".reader-top h2");
    return (heading?.textContent || "biology").trim();
  };

  function setDepth(level) {
    reader.classList.remove("bm-level-lv1", "bm-level-lv2", "bm-level-lv3");
    reader.classList.add("bm-level-lv" + level);
    reader.dataset.learningLevel = String(level);
    reader.querySelectorAll(".bm-level-button").forEach(button => {
      const active = button.dataset.level === String(level);
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const support = reader.querySelector(".bm-support-sections");
    const advanced = reader.querySelector(".bm-advanced-learning");
    if (support) support.open = level === 3;
    if (advanced) advanced.open = level === 3;
    try { localStorage.setItem("bm-learning-depth-v11", String(level)); } catch (_) {}
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[char]);
  }

  function buildHandout() {
    const clone = reader.cloneNode(true);
    clone.classList.remove("bm-level-lv1", "bm-level-lv2", "bm-level-lv3");
    clone.removeAttribute("data-learning-level");
    clone.querySelectorAll(".bm-level-control,.bm-export-actions,.bm-reader-print,.bm-app-back,.bm-support-tools,.bm-inline-video-player,.bm-course-notes,.bm-handwriting,.bm-inline-ink-toolbar").forEach(node => node.remove());
    clone.querySelectorAll("button,input,select,textarea").forEach(node => node.remove());
    clone.querySelectorAll("details").forEach(node => { node.open = true; });
    clone.querySelectorAll("[hidden]").forEach(node => node.hidden = false);
    clone.querySelectorAll(".bm-inline-video-player").forEach(node => { node.hidden = false; });
    const title = clone.querySelector(".reader-top h2")?.textContent?.trim() || "Biology Master 課程講義";
    const videoRows = [];
    const seenVideos = new Set();
    reader.querySelectorAll(".bm-inline-video").forEach(card => {
      const play = card.querySelector("[data-bm-video-id]");
      const videoId = play?.getAttribute("data-bm-video-id") || "";
      if (videoId && seenVideos.has(videoId)) return;
      if (videoId) seenVideos.add(videoId);
      const section = card.closest(".lesson-section");
      const sectionTitle = section?.querySelector("h3")?.textContent?.trim() || "本單元補充影片";
      const videoTitle = card.querySelector("h4")?.textContent?.trim() || "課程影片";
      const description = card.querySelector("p")?.textContent?.trim() || "";
      const kind = card.querySelector(".bm-inline-video-meta span")?.textContent?.trim() || "課程影片";
      videoRows.push("<tr><td>" + escapeHTML(sectionTitle) + "</td><td><strong>" + escapeHTML(videoTitle) + "</strong><small>" + escapeHTML(kind) + "</small></td><td>" + escapeHTML(description) + "</td></tr>");
    });
    const videoIndexHTML = videoRows.length
      ? '<section class="bm-handout-video-index"><div class="bm-handout-video-kicker">VIDEO-TO-LESSON INDEX · 影片與課程對照</div><h2>本單元影片學習索引</h2><p>以下影片依照本單元教材段落集中整理；每個單元只產生一份完整講義，不會按影片拆成多份。</p><div class="tablewrap"><table><thead><tr><th>對應課程段落</th><th>影片主題</th><th>影片重點</th></tr></thead><tbody>' + videoRows.join("") + '</tbody></table></div></section>'
      : "";

    const cssLinks = [...document.querySelectorAll('link[rel="stylesheet"][href]')]
      .map(link => new URL(link.getAttribute("href"), location.href).href)
      .map(href => '<link rel="stylesheet" href="' + href.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">')
      .join("\n");
    const inlineStyles = [...document.querySelectorAll("style")].map(style => style.textContent || "").join("\n");
    const html = '<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      escapeHTML(title) + '｜Biology Master 講義</title>' + cssLinks +
      '<style>' + inlineStyles + '\n' +
      '.bm-handout-video-index{margin:24px 0;padding:22px;background:#f1f5ee;border:1px solid #dce6d8;border-radius:10px}.bm-handout-video-kicker{font:700 10px/1.5 sans-serif;letter-spacing:1.5px;color:#718a68}.bm-handout-video-index h2{margin:5px 0 8px;color:#294536;font-size:22px}.bm-handout-video-index p{color:#657267;font-size:13px}.bm-handout-video-index td small{display:block;color:#7a887d;margin-top:4px}body{margin:0;padding:28px 18px;background:#f4f2eb;color:#202a24}#course{display:block!important;max-width:1120px;margin:0 auto;padding:0!important;background:transparent!important}#reader{display:block!important;max-width:100%;margin:0 auto;padding:clamp(18px,4vw,42px);background:#fbfaf6;border:1px solid #deded4;box-shadow:0 10px 34px rgba(30,48,34,.06)}.bm-handout-toolbar{max-width:1120px;margin:0 auto 14px;display:flex;justify-content:space-between;align-items:center;gap:12px;font:12px/1.6 sans-serif;color:#68766a}.bm-handout-toolbar button{border:0;border-radius:4px;padding:10px 14px;background:#294536;color:white;font:inherit;font-weight:700;cursor:pointer}.bm-handout-toolbar a{color:#315b40;text-decoration:underline}@media print{body{padding:0;background:white}#reader{border:0;box-shadow:none;padding:0}.bm-handout-toolbar{display:none!important}@page{margin:12mm}}</style></head><body>' +
      '<header class="bm-handout-toolbar"><span>Biology Master · 完整單元講義（含本單元核心、補充、進階內容與圖表）</span><span><a href="' + location.href.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">返回學習平台</a>　<button type="button" onclick="window.print()">列印／另存 PDF</button></span></header>' +
      '<main id="course"><div class="bm-handout-cover"><div class="bm-handout-brand">BIOLOGY MASTER · UNIT HANDBOOK</div><h1>' + escapeHTML(title) + '</h1><p>完整單元講義｜高中核心・補充教材・進階延伸</p><div>本講義整合本單元所有課程段落、重點圖表、易錯觀念與延伸教材；不再依影片拆成多份。</div></div>' + videoIndexHTML + clone.outerHTML + '</main></body></html>';
    return { title, html };
  }

  function openHandout(printAfterOpen) {
    const handout = buildHandout();
    const popup = window.open("", "_blank");
    if (!popup) {
      alert("瀏覽器封鎖了新視窗。請允許此網站開啟新視窗後再試一次。");
      return;
    }
    popup.document.open();
    popup.document.write(handout.html);
    popup.document.close();
    if (printAfterOpen) window.setTimeout(() => { try { popup.focus(); popup.print(); } catch (_) {} }, 900);
  }

  function downloadHandout() {
    const handout = buildHandout();
    const blob = new Blob([handout.html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = handout.title.replace(/[\\/:*?"<>|]/g, "_") + "_Biology_Master.html";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  function attachExportActions() {
    const side = reader.querySelector(".bm-reader-heading-side");
    if (!side || side.querySelector(".bm-export-actions")) return;
    const actions = document.createElement("div");
    actions.className = "bm-export-actions";
    const read = document.createElement("button");
    read.type = "button"; read.className = "bm-reader-export"; read.textContent = "預覽整個單元講義";
    read.addEventListener("click", () => openHandout(false));
    const download = document.createElement("button");
    download.type = "button"; download.className = "bm-reader-export"; download.textContent = "下載整個單元講義";
    download.addEventListener("click", downloadHandout);
    actions.append(read, download);
    side.append(actions);
    const print = side.querySelector(".bm-reader-print");
    if (print) print.addEventListener("click", event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      openHandout(true);
    }, true);
  }

  function refresh() {
    const heading = reader.querySelector(".reader-top h2");
    if (!heading) return;
    const unit = unitKey();
    if (unit !== lastUnit) {
      lastUnit = unit;
      // Keep the learner's chosen depth when navigating between units.
      let preferred = 2;
      try {
        const saved = Number(localStorage.getItem("bm-learning-depth-v11"));
        if ([1, 2, 3].includes(saved)) preferred = saved;
      } catch (_) {}
      setDepth(preferred);
    }
    attachExportActions();
  }

  // The course reader is rendered dynamically; observe unit changes without touching its data.
  const observer = new MutationObserver(refresh);
  observer.observe(reader, { childList: true, subtree: true });
  refresh();

  // Keep the existing depth switcher and its visual state synchronized.
  document.addEventListener("click", event => {
    const button = event.target.closest("#reader .bm-level-button");
    if (!button) return;
    const level = Number(button.dataset.level);
    if (![1, 2, 3].includes(level)) return;
    setDepth(level);
  });

  // The exam centre should open the exact unit currently being reviewed.
  document.getElementById("bmExamOpenCourse")?.addEventListener("click", event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const select = document.getElementById("bmExamUnit");
    if (!select) return;
    const unit = Number(select.value) + 1;
    const target = location.pathname + "?unit=" + encodeURIComponent(String(unit)) + "#course";
    location.assign(target);
  }, true);
})();
