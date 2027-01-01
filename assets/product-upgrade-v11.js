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
    const title = reader.querySelector(".reader-top h2")?.textContent?.trim() || "Biology Master 課程講義";
    const textOf = (root, selector) => root.querySelector(selector)?.textContent?.trim() || "";
    const coreSections = [...reader.querySelectorAll(".lesson-section")].filter(section =>
      textOf(section, ".lesson-section-meta").includes("HIGH SCHOOL CORE")
    );
    const supportSections = [...reader.querySelectorAll(".bm-support-sections .lesson-section")];
    const objectives = [...reader.querySelectorAll(".bm-highschool-guide li")].map(item => item.textContent.trim()).filter(Boolean);
    const clean = value => escapeHTML(String(value || "").replace(/\\s+/g, " ").trim());
    const sectionHTML = (section, index, isSupplement) => {
      const heading = textOf(section, "h3") || ("學習段落 " + (index + 1));
      const explanation = section.querySelector(".lesson-body")?.innerHTML || "";
      const depth = section.querySelector(".bm-depth-panel-2");
      const chain = textOf(depth || section, ".bm-depth-chain span");
      const application = textOf(depth || section, ".bm-depth-check span");
      const misconception = textOf(depth || section, ".bm-depth-vocabulary span");
      const advanced = textOf(section, ".bm-depth-panel-3");
      const visualNodes = [...section.querySelectorAll(".bio-figures,.diagram,.digestive-atlas,.interactive-intestine")];
      const visualHTML = visualNodes.map(node => node.outerHTML).join("");
      const videoCards = [...section.querySelectorAll(".bm-inline-video")].map(card => {
        const videoTitle = textOf(card, "h4");
        const description = textOf(card, "p");
        const url = card.querySelector("a[href]")?.getAttribute("href");
        return '<li><strong>' + clean(videoTitle || "課程影片") + '</strong>' +
          (description ? '<p>' + clean(description) + '</p>' : "") +
          (url ? '<a href="' + clean(url) + '" target="_blank" rel="noopener">開啟影片</a>' : "") + '</li>';
      }).join("");
      return '<article class="bm-handout-section' + (isSupplement ? ' is-reference' : '') + '">' +
        '<div class="bm-handout-section-no">' + (isSupplement ? 'REFERENCE' : 'SECTION ' + String(index + 1).padStart(2,"0")) + '</div>' +
        '<h2>' + clean(heading) + '</h2>' +
        '<div class="bm-handout-core"><h3>核心概念｜Core explanation</h3>' + explanation + '</div>' +
        (chain ? '<div class="bm-handout-mechanism"><h3>理解架構｜Mechanism map</h3><p>' + clean(chain) + '</p></div>' : '') +
        (application ? '<div class="bm-handout-exam"><h3>高中考點｜High-school application</h3><p>' + clean(application) + '</p></div>' : '') +
        (misconception ? '<div class="bm-handout-check"><h3>易錯觀念｜Common misconception</h3><p>' + clean(misconception) + '</p></div>' : '') +
        (visualHTML ? '<div class="bm-handout-visuals">' + visualHTML + '</div>' : '') +
        (videoCards ? '<div class="bm-handout-videos"><h3>對應影音｜Video resources</h3><ul>' + videoCards + '</ul></div>' : '') +
        '</article>';
    };
    const toc = coreSections.map((section,index) =>
      '<li><span>' + String(index + 1).padStart(2,"0") + '</span>' + clean(textOf(section,"h3")) + '</li>'
    ).join("");
    const objectivesHTML = objectives.length
      ? '<section class="bm-handout-objectives"><div class="bm-handout-kicker">LEARNING OUTCOMES</div><h2>完成本單元後，你應該能夠</h2><ul>' + objectives.map(item => '<li>' + clean(item) + '</li>').join("") + '</ul></section>'
      : "";
    const coreHTML = coreSections.map((section,index) => sectionHTML(section,index,false)).join("");
    const supportHTML = supportSections.length
      ? '<section class="bm-handout-reference"><div class="bm-handout-kicker">REFERENCE LIBRARY</div><h2>補充閱讀｜Reference notes</h2><p>以下內容用於補足高中主線的背景、跨章節連結與應用情境。</p>' +
        supportSections.map((section,index) => sectionHTML(section,index,true)).join("") + '</section>'
      : "";
    const advancedItems = [...reader.querySelectorAll(".bm-advanced-item")].map(item =>
      '<article class="bm-handout-advanced"><div class="bm-handout-kicker">' + clean(textOf(item,".bm-advanced-meta")) + '</div><h3>' + clean(textOf(item,"h4")) + '</h3><p>' + clean(textOf(item,"p")) + '</p><p><strong>推理提示：</strong>' + clean(textOf(item,"aside")) + '</p></article>'
    ).join("");
    const videoRows = [];
    const seenVideos = new Set();
    reader.querySelectorAll(".bm-inline-video").forEach(card => {
      const videoId = card.querySelector("[data-bm-video-id]")?.getAttribute("data-bm-video-id") || "";
      if (videoId && seenVideos.has(videoId)) return;
      if (videoId) seenVideos.add(videoId);
      const section = card.closest(".lesson-section");
      videoRows.push("<tr><td>" + clean(textOf(section || reader,"h3")) + "</td><td>" +
        clean(textOf(card,"h4")) + "</td><td>" + clean(textOf(card,"p")) + "</td></tr>");
    });
    const videoIndexHTML = videoRows.length
      ? '<section class="bm-handout-video-index"><div class="bm-handout-kicker">VIDEO INDEX</div><h2>單元影音索引</h2><div class="tablewrap"><table><thead><tr><th>對應段落</th><th>影片主題</th><th>內容摘要</th></tr></thead><tbody>' + videoRows.join("") + '</tbody></table></div></section>'
      : "";
    const cssLinks = [...document.querySelectorAll('link[rel="stylesheet"][href]')]
      .map(link => new URL(link.getAttribute("href"), location.href).href)
      .map(href => '<link rel="stylesheet" href="' + href.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">')
      .join("\\n");
    const inlineStyles = [...document.querySelectorAll("style")].map(style => style.textContent || "").join("\\n");
    const html = '<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      escapeHTML(title) + '｜Biology Master 單元講義</title>' + cssLinks +
      '<style>' + inlineStyles + '\\n' +
      'body{margin:0;padding:28px 18px;background:#f4f2eb;color:#202a24;font-family:"Noto Sans TC",sans-serif;line-height:1.9}#course{max-width:920px;margin:auto}.bm-handout-toolbar{max-width:920px;margin:0 auto 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:12px;color:#68766a}.bm-handout-toolbar button{border:0;padding:9px 14px;background:#294536;color:white;font:inherit;cursor:pointer}.bm-handout-toolbar a{color:#315b40}.bm-handout-cover{padding:54px 48px 44px;background:#fbfaf6;border-top:4px solid #425b46;margin-bottom:24px}.bm-handout-brand,.bm-handout-kicker{font:700 10px/1.5 sans-serif;letter-spacing:.16em;color:#84927e}.bm-handout-cover h1{font:600 clamp(30px,5vw,46px)/1.35 "Noto Serif TC",serif;margin:22px 0 12px}.bm-handout-cover p{color:#60745f;font-size:14px}.bm-handout-cover .bm-handout-meta{margin-top:36px;padding-top:14px;border-top:1px solid #deded4;font-size:11px;color:#7a8278}.bm-handout-objectives,.bm-handout-outline,.bm-handout-video-index,.bm-handout-reference{padding:28px 32px;margin:20px 0;background:#fbfaf6;border:1px solid #deded4}.bm-handout-objectives h2,.bm-handout-outline h2,.bm-handout-video-index h2,.bm-handout-reference>h2{font:600 22px "Noto Serif TC",serif}.bm-handout-outline ol{columns:2;column-gap:36px;padding-left:24px}.bm-handout-outline li{padding:5px 0;break-inside:avoid}.bm-handout-outline li span{font:700 10px sans-serif;color:#87937d;margin-right:10px}.bm-handout-section{padding:30px 32px;margin:20px 0;background:#fffefa;border:1px solid #e1dfd6;break-inside:avoid}.bm-handout-section-no{font:700 9px sans-serif;letter-spacing:.15em;color:#8a967e}.bm-handout-section>h2{font:600 24px/1.5 "Noto Serif TC",serif;margin:7px 0 20px;color:#2c4031}.bm-handout-section h3{font-size:14px;color:#415a45;margin:18px 0 7px}.bm-handout-section p{margin:7px 0}.bm-handout-mechanism,.bm-handout-exam,.bm-handout-check{padding:12px 16px;margin:12px 0;background:#f3f4ed;border-left:3px solid #819477}.bm-handout-mechanism p,.bm-handout-exam p,.bm-handout-check p{margin:0}.bm-handout-section .bio-figures,.bm-handout-section .diagram{margin:18px 0}.bm-handout-videos{font-size:13px}.bm-handout-videos li{margin:7px 0}.bm-handout-videos p{font-size:12px;color:#68766a}.bm-handout-section.is-reference{background:#f8f8f3}.bm-handout-advanced{padding:18px 24px;border-bottom:1px solid #deded4}.bm-handout-video-index td{vertical-align:top}.bm-handout-reference>p{color:#69756a;font-size:13px}@media(max-width:650px){body{padding:12px}.bm-handout-cover,.bm-handout-objectives,.bm-handout-outline,.bm-handout-video-index,.bm-handout-reference,.bm-handout-section{padding:20px}.bm-handout-outline ol{columns:1}.bm-handout-toolbar{align-items:flex-start;flex-direction:column}}@media print{body{padding:0;background:#fff}.bm-handout-toolbar{display:none!important}.bm-handout-cover{min-height:75vh;display:flex;flex-direction:column;justify-content:center;break-after:page}.bm-handout-objectives,.bm-handout-outline{break-after:page}.bm-handout-section{break-inside:auto;border-color:#ddd}.bm-handout-mechanism,.bm-handout-exam,.bm-handout-check{break-inside:avoid}@page{margin:14mm}}</style></head><body>' +
      '<header class="bm-handout-toolbar"><span>Biology Master · 重編單元講義</span><span><a href="' + location.href.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">返回課程</a>　<button type="button" onclick="window.print()">列印／另存 PDF</button></span></header>' +
      '<main id="course"><header class="bm-handout-cover"><div class="bm-handout-brand">BIOLOGY MASTER · EDITORIAL UNIT HANDBOOK</div><h1>' + escapeHTML(title) + '</h1><p>高中主線整理｜核心概念・機制架構・考點核對</p><div class="bm-handout-meta">依照單元概念重新編排 · 可列印、可另存 PDF</div></header>' +
      objectivesHTML + '<section class="bm-handout-outline"><div class="bm-handout-kicker">UNIT OUTLINE</div><h2>本單元學習地圖</h2><ol>' + toc + '</ol></section>' +
      coreHTML + supportHTML + (advancedItems ? '<section class="bm-handout-reference"><div class="bm-handout-kicker">ADVANCED READING</div><h2>超修與奧林匹亞延伸</h2>' + advancedItems + '</section>' : '') +
      videoIndexHTML + '</main></body></html>';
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
    if (![2, 3].includes(level)) return;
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
