import { chromium } from "playwright";
import fs from "node:fs";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const pageErrors = [];
const requestedPaths = new Set();
page.on("request", request => {
  try { requestedPaths.add(new URL(request.url()).pathname); } catch (_) {}
});
const screenshotDir = "artifacts/interface-review";
fs.mkdirSync(screenshotDir, { recursive: true });
page.on("pageerror", error => pageErrors.push(error.message));

try {
  const response = await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error("Homepage did not return HTTP 200.");

  await page.waitForSelector("#bm-home-menu.bm-home-editorial.bm-panel-active");
  const deferredAtHome = [
    "assets/biology-course-data.js",
    "assets/biology-learning-center.js",
    "assets/biology-real-models.js",
    "assets/study-workbench.js"
  ].filter(path => requestedPaths.has("/" + path));
  if (deferredAtHome.length) {
    throw new Error("Heavy feature modules must remain deferred on the homepage: " + deferredAtHome.join(", "));
  }
  const homepageResourceAudit = await page.evaluate(() => {
    const entries = performance.getEntriesByType("resource");
    return {
      courseModuleRequested: entries.some(entry => entry.name.includes("biology-course-data.js")),
      learningCenterRequested: entries.some(entry => entry.name.includes("biology-learning-center.js")),
      realModelsRequested: entries.some(entry => entry.name.includes("biology-real-models.js")),
      workbenchRequested: entries.some(entry => entry.name.includes("study-workbench.js")),
      resourceCount: entries.length
    };
  });
  if (homepageResourceAudit.courseModuleRequested || homepageResourceAudit.learningCenterRequested ||
      homepageResourceAudit.realModelsRequested || homepageResourceAudit.workbenchRequested) {
    throw new Error("Homepage requested a deferred feature module: " + JSON.stringify(homepageResourceAudit));
  }
  console.log("Homepage deferred-resource audit:", JSON.stringify(homepageResourceAudit));
  const structuralAudit = await page.evaluate(() => {
    const ids=[...document.querySelectorAll("[id]")].map(el=>el.id);
    const duplicates=[...new Set(ids.filter((id,index)=>ids.indexOf(id)!==index))];
    const brokenAnchors=[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute("href")).filter(h=>h&&h!=="#"&&h.length>1&&!document.getElementById(h.slice(1)));
    const unnamedImages=[...document.images].filter(img=>!img.hasAttribute("alt")).length;
    return {duplicates,brokenAnchors:[...new Set(brokenAnchors)],unnamedImages,title:document.title,lang:document.documentElement.lang,viewport:!!document.querySelector('meta[name="viewport"]')};
  });
  if(structuralAudit.duplicates.length)throw new Error("Duplicate HTML IDs found: "+structuralAudit.duplicates.join(", "));
  if(structuralAudit.brokenAnchors.length)throw new Error("Broken in-page navigation links: "+structuralAudit.brokenAnchors.join(", "));
  if(structuralAudit.unnamedImages)throw new Error("Images missing alt attributes: "+structuralAudit.unnamedImages);
  if(!structuralAudit.title||!structuralAudit.lang||!structuralAudit.viewport)throw new Error("International metadata audit failed: "+JSON.stringify(structuralAudit));
  const v8Stylesheet = await page.evaluate(() =>
    [...document.styleSheets].some(sheet => sheet.href?.includes("biology-interface-v8.css"))
  );
  if (!v8Stylesheet) throw new Error("V8 stylesheet did not load in the browser.");
  const v10Stylesheet = await page.evaluate(() =>
    [...document.styleSheets].some(sheet => sheet.href?.includes("biology-interface-v10.css"))
  );
  if (!v10Stylesheet) throw new Error("V10 unified interface stylesheet did not load in the browser.");
  const visualTokens = await page.evaluate(() => ({
    background: getComputedStyle(document.body).backgroundColor,
    font: getComputedStyle(document.body).fontFamily,
    heroFont: getComputedStyle(document.querySelector(".bm-home-intro h1")).fontFamily
  }));
  if (!visualTokens.font.includes("DM Sans") || !visualTokens.heroFont.includes("Noto Serif TC")) {
    throw new Error("V8 typography tokens are not applied: " + JSON.stringify(visualTokens));
  }

  // The secondary Learning Center is intentionally grouped under the homepage tools disclosure.
  await page.locator("#bm-home-menu .bm-home-tools").evaluate(el => { el.open = true; });
  await page.locator('#bm-home-menu .bm-home-tools-grid a[href="#bm-learning-center"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-learning-center")?.classList.contains("bm-panel-active"));
  if (!(await page.locator("#bm-learning-center .bm-lc-grid").isVisible())) {
    throw new Error("Top navigation did not reveal the original Learning Center layout.");
  }
  if (await page.locator("#bm-learning-center .bm-app-back").count() !== 1) {
    throw new Error("Learning Center must have exactly one consistent return-to-menu control.");
  }
  await page.locator(".bm-nav-brand").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));

  // Every menu route must activate only its own panel; no feature may fall through to Learning Pathways.
  const panelIds=["bm-pathways","bm-study-desk","bm-exam-cram","course","quiz","glossary","bm-learning-center","bm4-lab"];
  await page.locator("#bm-home-menu .bm-home-tools").evaluate(el => { el.open = true; });
  for (const id of panelIds) {
    await page.locator('#bm-home-menu a[href="#'+id+'"]').first().click();
    await page.waitForFunction(id => document.getElementById(id)?.classList.contains("bm-panel-active"),id);
    const state=await page.evaluate(ids=>ids.map(id=>{
      const el=document.getElementById(id);
      return {id,active:el?.classList.contains("bm-panel-active"),display:el?getComputedStyle(el).display:null};
    }),panelIds);
    const visible=state.filter(x=>x.display!=="none").map(x=>x.id);
    if(visible.length!==1||visible[0]!==id) {
      throw new Error("Panel routing mismatch for #"+id+"; visible panels="+JSON.stringify(visible));
    }
    await page.locator(".bm-nav-brand").click();
    await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  }

  for (const selector of [
    "#bm-study-desk", "#bm-exam-cram", "#course", "#quiz", "#glossary",
    "#bm4-lab", "#bm5-3d", "#bm-learning-center",
    "#bmAiEndpoint", "#bmAiQuestion", "#bmAiSolve"
  ]) {
    if (await page.locator(selector).count() !== 1) throw new Error("Missing or duplicate core element: " + selector);
  }

  await page.waitForFunction(
    () => document.querySelectorAll("#chapterList .chapter").length > 0,
    null,
    { timeout: 12000 }
  ).catch(async error => {
    const state = await page.evaluate(() => ({
      chapterButtons: document.querySelectorAll("#chapterList .chapter").length,
      chapterListText: document.querySelector("#chapterList")?.innerText || "",
      readerText: document.querySelector("#reader")?.innerText?.slice(0, 300) || "",
      courseSearchPresent: Boolean(document.querySelector("#chapterSearch"))
    }));
    throw new Error("Course navigation did not initialize. State=" + JSON.stringify(state) +
      "; pageErrors=" + pageErrors.join(" | ") + "; cause=" + error.message);
  });

  const unitCount = await page.locator("#chapterList .chapter").count();
  if (unitCount !== 25) throw new Error("Expected 25 course units but found " + unitCount);

  // High-school material stays visible first; optional advanced material is collapsed until requested.
  await page.locator('.bm-nav-links a[href="#course"]').evaluate(el => el.click());
  await page.waitForFunction(() => document.querySelector("#course")?.classList.contains("bm-panel-active"));
  await page.waitForSelector("#reader .bm-advanced-learning", { state: "attached" });
  const unitOneCoreCards = await page.locator("#reader > .lesson-section[data-source-index]").count();
  if (unitOneCoreCards !== 12) throw new Error("Unit 1 must follow the current expanded video-led sequence in twelve core cards; found " + unitOneCoreCards);
  if (await page.locator("#reader .bm-support-sections").count() !== 1) throw new Error("Unit 1 must preserve supplementary material in a separate reference panel.");
  if (await page.locator("#reader .bm-support-sections").evaluate(el => el.open)) throw new Error("Unit 1 supplementary material must be collapsed by default.");
  const unitOneReaderText = await page.locator("#reader").innerText();
  for (const incorrectTerm of ["磷酸二酯鍵（Ester bond）","胺基可接受質（Substrate）子","化（Differentiation）學消化"]) {
    if (unitOneReaderText.includes(incorrectTerm)) throw new Error("Incorrect bilingual terminology rendered in Unit 1: " + incorrectTerm);
  }

  // Verify the three-level learning selector and clean collapsible chapter index.
  const levelOne = page.locator("#reader .bm-level-button[data-level='1']");
  const levelTwo = page.locator("#reader .bm-level-button[data-level='2']");
  const levelThree = page.locator("#reader .bm-level-button[data-level='3']");
  if (await levelOne.count() !== 1 || await levelTwo.count() !== 1 || await levelThree.count() !== 1) {
    throw new Error("The learning selector must contain exactly one button for each of Lv.1, Lv.2, and Lv.3.");
  }
  if (!(await page.locator("#reader").evaluate(el => el.classList.contains("bm-level-lv2")))) {
    throw new Error("The high-school core must be the default learning mode.");
  }
  if (await page.locator("#reader .lesson-body:visible").count() === 0) {
    throw new Error("Full high-school lesson explanations must remain visible in the default mode.");
  }
  await levelOne.click();
  if (!(await page.locator("#reader").evaluate(el => el.classList.contains("bm-level-lv1"))) ||
      !(await page.locator("#reader").evaluate(el => el.dataset.learningLevel === "1"))) {
    throw new Error("Lv.1 must activate its own simplified learning state.");
  }
  await levelTwo.click();
  if (!(await page.locator("#reader").evaluate(el => el.classList.contains("bm-level-lv2"))) ||
      !(await page.locator("#reader").evaluate(el => el.dataset.learningLevel === "2"))) {
    throw new Error("Lv.2 must restore the standard high-school learning state.");
  }
  if (await page.locator("#reader .bm-depth-panel").count() !== 0 ||
      unitOneReaderText.includes("建議整理架構") ||
      unitOneReaderText.includes("奧林匹亞思考")) {
    throw new Error("Generic learning-level template cards must not appear in the course reader.");
  }
  const toc = page.locator("#reader details.bm-reader-toc");
  if (await toc.count() !== 1 || await toc.evaluate(el => el.open)) {
    throw new Error("The unit contents index must be a collapsed details disclosure by default.");
  }
  const tocPosition = await toc.evaluate(el => getComputedStyle(el).position);
  if (tocPosition === "sticky" || tocPosition === "fixed") {
    throw new Error("The unit contents index must not stick over the reading viewport.");
  }
  await toc.locator("summary").click();
  if (!(await toc.evaluate(el => el.open))) throw new Error("The unit contents index did not expand.");
  await toc.locator("summary").click();
  if (await toc.evaluate(el => el.open)) throw new Error("The unit contents index did not collapse.");

  await levelThree.click();
  const levelThreeState = await page.evaluate(() => {
    const reader = document.querySelector("#reader");
    const support = reader?.querySelector(".bm-support-sections");
    const advanced = reader?.querySelector(".bm-advanced-learning");
    return {level:reader?.dataset.learningLevel,supportOpen:support?.open,advancedOpen:advanced?.open,
      buttons:[...reader.querySelectorAll(".bm-level-button")].map(x=>({level:x.dataset.level,pressed:x.getAttribute("aria-pressed")}))};
  });
  console.log("Learning depth Lv.3 browser state:", JSON.stringify(levelThreeState));
  if (!(await page.locator("#reader .bm-support-sections").evaluate(el => el.open))) {
    throw new Error("Advanced mode must reveal the supplementary learning layer.");
  }
  if (!(await page.locator("#reader .bm-advanced-learning").evaluate(el => el.open))) {
    throw new Error("Advanced mode must reveal the advanced learning layer.");
  }
  await levelTwo.click();
  if (!(await page.locator("#reader").evaluate(el => el.classList.contains("bm-level-lv2")))) {
    throw new Error("High-school mode must restore the full high-school core view.");
  }
  const supportFilter = page.locator("#bmSupportFilter");
  if (await supportFilter.count()) {
    await levelThree.click();
    await page.waitForFunction(() => document.querySelector("#reader .bm-support-sections")?.open === true);
    await supportFilter.selectOption("disease");
    const visibleSupportTopics = await page.locator("#reader .bm-support-content .lesson-section:visible").evaluateAll(nodes => nodes.map(node => node.dataset.topic));
    if (visibleSupportTopics.some(topic => topic !== "disease")) throw new Error("Supplementary topic filter displayed a mismatched category.");
    await supportFilter.selectOption("all");
  }

  // The printable handout is a separately edited learning artifact, not a clone of the course UI.
  const [handoutPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("#reader .bm-reader-export").filter({hasText:"預覽整個單元講義"}).click()
  ]);
  await handoutPage.waitForLoadState("domcontentloaded");
  const handoutText = await handoutPage.locator("body").innerText();
  if (!handoutText.includes("本單元學習地圖") ||
      !handoutText.includes("核心概念") ||
      !handoutText.includes("高中考點")) {
    throw new Error("The unit handout is missing its independently structured study-guide sections.");
  }
  for (const forbidden of ["LV.2 · HIGH SCHOOL CORE","LV.3 · ADVANCED / OLYMPIAD","建議整理架構","奧林匹亞思考"]) {
    if (handoutText.includes(forbidden)) throw new Error("The unit handout contains an unwanted generic learning card: " + forbidden);
  }
  if (await handoutPage.locator(".bm-global-nav,.bm-app-back,.bm-level-control").count()) {
    throw new Error("The printable handout must not contain the website navigation or learning controls.");
  }
  await handoutPage.close();

  await page.waitForSelector("#reader .bm-video-led-banner");
  if (!(await page.locator("#reader .bm-video-led-banner").innerText()).includes("教師官方影片")) throw new Error("Unit 1 video-led curriculum introduction is missing.");
  await page.waitForSelector("#reader .bm-inline-video");
  const unitOneVideoCards = await page.locator("#reader .bm-inline-video").count();
  if (unitOneVideoCards !== 3) throw new Error("Unit 1 must show three selected videos following the teacher official lesson sequence; found " + unitOneVideoCards);
  if (await page.locator("#reader .bm-curated-video-study").count()) throw new Error("Unit 1 must not render a separate bottom video section.");
  if (await page.locator("#reader .bm-inline-video").evaluateAll(cards => cards.some(card => !card.closest(".lesson-section")))) {
    throw new Error("Every Unit 1 video must be nested in its matching lesson section.");
  }
  if (!(await page.locator("#reader .bm-cross-unit").innerText()).includes("澱粉")) {
    throw new Error("Unit 1 cross-unit comparison must include the starch/glycogen/cellulose distinction.");
  }
  await page.locator("#reader .bm-video-play").first().click();
  await page.waitForSelector("#reader .bm-inline-video-player iframe");
  const curatedFrame = await page.locator("#reader .bm-inline-video-player iframe").first().getAttribute("src");
  if (!curatedFrame?.includes("G_WxkoM8uBQ")) throw new Error("Inline video play button did not load the first official life-introduction video in its matching lesson card.");
  await page.locator("#chapterList .chapter").nth(1).click();
  await page.waitForFunction(() => document.querySelector("#reader .lesson-concept-figure")?.textContent.includes("CELL STRUCTURE"));
  const cellDiagramAudit = await page.locator("#reader .lesson-concept-figure").first().evaluate(figure => ({
    inLesson: !!figure.closest(".lesson-section"),
    width: figure.getBoundingClientRect().width,
    svgWidth: figure.querySelector("svg")?.getBoundingClientRect().width || 0,
    captionFont: parseFloat(getComputedStyle(figure.querySelector("figcaption")).fontSize)
  }));
  if (!cellDiagramAudit.inLesson || cellDiagramAudit.width < 650 || cellDiagramAudit.svgWidth < 620 || cellDiagramAudit.captionFont < 14) {
    throw new Error("Unit 2 cell diagram must be large and embedded in its matching lesson: " + JSON.stringify(cellDiagramAudit));
  }
  await page.locator("#chapterList .chapter").nth(2).click();
  await page.waitForFunction(() => document.querySelector("#reader .lesson-concept-figure")?.textContent.includes("FLUID MOSAIC MODEL"));
  const membraneDiagramAudit = await page.locator("#reader .lesson-concept-figure").evaluateAll(figures => ({
    count: figures.length,
    allInLessons: figures.every(figure => !!figure.closest(".lesson-section")),
    largestSvg: Math.max(...figures.map(figure => figure.querySelector("svg")?.getBoundingClientRect().width || 0))
  }));
  if (membraneDiagramAudit.count < 2 || !membraneDiagramAudit.allInLessons || membraneDiagramAudit.largestSvg < 620) {
    throw new Error("Unit 3 membrane diagrams must be large and embedded in their matching lessons: " + JSON.stringify(membraneDiagramAudit));
  }
  await page.locator("#chapterList .chapter").nth(7).click();
  await page.waitForFunction(() => document.querySelector("#reader .bm-cross-unit")?.textContent.includes("變性與水解"));
  if (await page.locator("#reader .bm-inline-video").count() !== 3) {
    throw new Error("Unit 8 must show three selected videos in the matching lesson sections.");
  }
  await page.locator("#chapterList .chapter").nth(24).click();
  await page.waitForFunction(() => document.querySelector("#reader .bm-cross-unit")?.textContent.includes("生物重複與技術重複"));
  if (!(await page.locator("#reader .bm-cross-unit").innerText()).includes("相關與因果")) {
    throw new Error("Unit 25 cross-unit comparison must distinguish correlation and causation.");
  }

  // The test intentionally persisted Lv.3 earlier; reset to the high-school default
  // before checking that optional Olympiad content is collapsed in the Lv.2 view.
  await page.locator("#reader .bm-level-button[data-level='2']").click();
  await page.waitForFunction(() => document.querySelector("#reader .bm-advanced-learning")?.open === false);
  const advancedPanel = page.locator("#reader .bm-advanced-learning").first();
  if (await advancedPanel.evaluate(el => el.open)) throw new Error("Advanced content must be collapsed in the default high-school view.");
  await page.locator("#reader .bm-level-button[data-level='3']").click();
  await page.waitForFunction(() => document.querySelector("#reader .bm-advanced-learning")?.open === true);
  if (!(await advancedPanel.innerText()).includes("生物奧林匹亞")) throw new Error("Advanced extension panel is missing its Olympiad content label.");
  const advancedSummary = advancedPanel.locator("summary");
  await advancedSummary.evaluate(el => el.click());
  if (await advancedPanel.evaluate(el => el.open)) throw new Error("Advanced extension summary must be able to collapse its content.");
  await advancedSummary.evaluate(el => el.click());
  if (!(await advancedPanel.evaluate(el => el.open))) throw new Error("Advanced extension summary must be able to reopen its content.");

  // Verify that every learning-center unit is a real course entry, not a decorative tile.
  await page.locator(".bm-nav-home").evaluate(el => el.click());
  await page.waitForSelector("#bm-home-menu.bm-home-editorial.bm-panel-active");
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-learning-center"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-learning-center")?.classList.contains("bm-panel-active"));
  if (new URL(page.url()).searchParams.has("unit")) throw new Error("Opening the learning center should clear a stale selected-unit query.");
  await page.locator("#bm-learning-center").scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    document.querySelectorAll("#bmLcUnits a.bm-lc-open-unit").length === 25 &&
    document.querySelectorAll("#bmLcUnits a.bm-lc-unit-title-link").length === 25
  );
  const titleLinks = await page.locator("#bmLcUnits a.bm-lc-unit-title-link").count();
  if (titleLinks !== 25) throw new Error("Every learning-center unit title must itself be clickable.");
  await page.waitForSelector("#bmLcReportTitle");
  const learningReport = await page.evaluate(() => ({
    title: document.querySelector("#bmLcReportTitle")?.textContent.trim(),
    metrics: ["bmLc7dSessions","bmLc30RoundAccuracy","bmLcStudyStreak","bmLcWeakUnit","bmLcUnitInsights"].every(id => Boolean(document.getElementById(id))),
    streakLabel: document.querySelector("#bmLcStudyStreak")?.previousElementSibling?.textContent.trim()
  }));
  if (learningReport.title !== "學習成效分析" || !learningReport.metrics || learningReport.streakLabel !== "連續測驗天數") {
    throw new Error("Learning analytics dashboard is incomplete or labels are inaccurate: " + JSON.stringify(learningReport));
  }
  await page.waitForFunction(() =>
    document.querySelector("#bmLcUnitFilter")?.value === "all" &&
    document.querySelector("#bmLcQuestionCount")?.textContent.includes("220")
  );
  const diagnosticSummary = await page.evaluate(() => ({
    selected: document.querySelector("#bmLcUnitFilter")?.value,
    total: document.querySelector("#bmLcQuestionCount")?.textContent,
    intro: document.querySelector("#bmLcUnitFilter")?.options[1]?.textContent,
    cell: document.querySelector("#bmLcUnitFilter")?.options[2]?.textContent,
    digestion: document.querySelector("#bmLcUnitFilter")?.options[12]?.textContent
  }));
  if (diagnosticSummary.selected !== "all" || !diagnosticSummary.total.includes("220") ||
      !diagnosticSummary.intro.includes("4 題") || !diagnosticSummary.cell.includes("4 題") ||
      !diagnosticSummary.digestion.includes("123 題")) {
    throw new Error("Diagnostic bank must default to all units and show actual per-unit counts without an invented target: " + JSON.stringify(diagnosticSummary));
  }
  await page.locator("#bmLcQuestionLimit").selectOption("10");
  await page.locator("#bmLcQuizStart").click();
  const mixedQuizUnits = [];
  for (let index = 0; index < 10; index++) {
    const currentQuestion = await page.evaluate(() => {
      const prompt = document.querySelector("#bmLcQuizArea .bm-lc-quiz-question")?.textContent;
      const question = window.BMLearningQuestions?.find(item => item.q === prompt);
      return question ? { unit: question.unit, answer: question.a } : null;
    });
    if (!currentQuestion) throw new Error("Mixed diagnostic question could not be matched to the source bank.");
    mixedQuizUnits.push(currentQuestion.unit);
    await page.locator("#bmLcQuizArea .bm-lc-choice").nth(currentQuestion.answer).click();
    await page.locator("#bmLcQuizArea .bm-lc-actions button").last().click();
  }
  if (new Set(mixedQuizUnits).size !== 10) {
    throw new Error("A 10-question mixed diagnostic should sample ten distinct units before repeating a unit: " + JSON.stringify(mixedQuizUnits));
  }
  const learningEntries = await page.locator("#bmLcUnits a.bm-lc-open-unit").evaluateAll(links =>
    links.map(link => ({ href: link.getAttribute("href"), label: link.textContent.trim(), aria: link.getAttribute("aria-label") }))
  );
  if (learningEntries.length !== 25 || learningEntries.some((entry, index) =>
    !entry.href.includes("unit=" + (index + 1)) || !entry.aria || !entry.label.includes("進入課程")
  )) throw new Error("Learning center must provide 25 direct, correctly indexed course entries: " + JSON.stringify(learningEntries));
  const unitTwelveLink = page.locator('#bmLcUnits a.bm-lc-open-unit[href*="unit=12"]');
  const unitTwelveHref = await unitTwelveLink.getAttribute("href");
  if (unitTwelveHref !== "?unit=12#course") throw new Error("Unit 12 course link target is incorrect: " + unitTwelveHref);
  await unitTwelveLink.click();
  await page.waitForFunction(() =>
    new URLSearchParams(location.search).get("unit") === "12" &&
    location.hash === "#course" &&
    document.querySelector("#course")?.classList.contains("bm-panel-active") &&
    /消化與營養吸收/.test(document.querySelector("#reader")?.innerText || "")
  );
  const panelState = await page.evaluate(() => ({
    url: location.href,
    title: document.title,
    readyState: document.readyState,
    bodyText: document.body?.innerText?.slice(0,300) || "",
    scriptCount: document.scripts.length,
    courseActive: document.querySelector("#course")?.classList.contains("bm-panel-active"),
    homeActive: document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"),
    panelIds: [...document.querySelectorAll(".bm-app-panel")].map(el => ({id:el.id,active:el.classList.contains("bm-panel-active")})),
    panelBoot: window.__bmPanelBoot || null
  }));
  if (!panelState.courseActive) throw new Error("Direct course route did not activate the course panel: " + JSON.stringify(panelState) + "; pageErrors=" + pageErrors.join(" | "));
  const directCourse = await page.evaluate(() => ({
    url: location.href,
    unit: new URLSearchParams(location.search).get("unit"),
    hash: location.hash,
    active: document.querySelector("#course")?.classList.contains("bm-panel-active"),
    reader: document.querySelector("#reader")?.innerText?.slice(0, 500) || "",
    heading: document.querySelector("#course")?.innerText?.slice(0, 200) || ""
  }));
  if (!directCourse.active || directCourse.unit !== "12" || directCourse.hash !== "#course" || !/消化與營養吸收/.test(directCourse.reader + directCourse.heading)) {
    throw new Error("Learning-center entry did not open the selected course unit: " + JSON.stringify(directCourse));
  }

  // The previous Olympiad-depth interaction is persisted across unit navigation.
  // Reset to Lv.2 before checking the default collapsed supplementary state of Unit 12.
  await page.locator("#reader .bm-level-button[data-level='2']").click();
  await page.waitForFunction(() => document.querySelector("#reader .bm-support-sections")?.open === false);
  const unitTwelveLinks = await page.locator("#reader details.bm-reader-toc > .bm-reader-toc-links > a").evaluateAll(nodes => nodes.map(a => ({text:a.innerText.trim(),href:a.getAttribute("href")})));\n  console.log("Unit 12 TOC audit:", JSON.stringify(unitTwelveLinks));\n  const unitTwelveCoreCards = unitTwelveLinks.length;
  if (unitTwelveCoreCards !== 10) throw new Error("Unit 12 must show ten consolidated core cards; found " + unitTwelveCoreCards);
  if (await page.locator("#reader .bm-support-sections").count() !== 1) throw new Error("Unit 12 must retain its detailed supplementary content.");
  if (await page.locator("#reader .bm-support-sections").evaluate(el => el.open)) throw new Error("Unit 12 supplementary material must be collapsed by default.");
  const unitTwelveReaderText = await page.locator("#reader").innerText();
  for (const incorrectTerm of ["非血基質（Stroma）鐵","相關（Correlation）路徑","胺基可接受質（Substrate）子"]) {
    if (unitTwelveReaderText.includes(incorrectTerm)) throw new Error("Incorrect bilingual terminology rendered in Unit 12: " + incorrectTerm);
  }
  if (await page.locator("#reader .bm-inline-video").count() !== 3) {
    throw new Error("Unit 12 must show three selected videos embedded in matching digestion and absorption lessons.");
  }
  if (await page.locator("#reader .bm-curated-video-study").count()) {
    throw new Error("Unit 12 must not place its videos in a separate bottom section.");
  }
  if (await page.locator("#reader .bm-inline-video").evaluateAll(cards => cards.some(card => !card.closest(".lesson-section")))) {
    throw new Error("Every Unit 12 video must appear inside a lesson section.");
  }
  for (const id of ["_AWWSZfmyNA","07fy6b3C3YY","6UyNM9G6cKc"]) {
    if (!(await page.locator("#reader .bm-inline-video").evaluateAll((cards, videoId) => cards.some(card => card.querySelector("[data-bm-video-id]")?.getAttribute("data-bm-video-id") === videoId), id))) throw new Error("Verified digestive video is missing from the reader: " + id);
  }
  const desktopFigureReadability = await page.locator("#reader .digestive-source-atlas .bio-figure").first().evaluate(figure => {
    const graphic = figure.querySelector("svg, img");
    const caption = figure.querySelector("figcaption");
    return {
      figureWidth: figure.getBoundingClientRect().width,
      graphicWidth: graphic?.getBoundingClientRect().width || 0,
      graphicHeight: graphic?.getBoundingClientRect().height || 0,
      captionFont: caption ? parseFloat(getComputedStyle(caption).fontSize) : 0,
      columns: getComputedStyle(figure.parentElement).gridTemplateColumns
    };
  });
  if (desktopFigureReadability.figureWidth < 650 || desktopFigureReadability.graphicWidth < 620 || desktopFigureReadability.captionFont < 14) {
    throw new Error("Unit 12 teaching figures and labels are too small on desktop: " + JSON.stringify(desktopFigureReadability));
  }
  await page.setViewportSize({width:390,height:844});
  const mobileFigureReadability = await page.locator("#reader .digestive-source-atlas .bio-figure").first().evaluate(figure => {
    const graphic = figure.querySelector("svg, img");
    const caption = figure.querySelector("figcaption");
    return {
      figureWidth: figure.getBoundingClientRect().width,
      graphicWidth: graphic?.getBoundingClientRect().width || 0,
      captionFont: caption ? parseFloat(getComputedStyle(caption).fontSize) : 0,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    };
  });
  if (mobileFigureReadability.figureWidth < 300 || mobileFigureReadability.graphicWidth < 280 || mobileFigureReadability.captionFont < 14 || mobileFigureReadability.overflow) {
    throw new Error("Unit 12 teaching figures are not readable or overflow on mobile: " + JSON.stringify(mobileFigureReadability));
  }
  await page.setViewportSize({width:1440,height:1000});

  // Every unit must place exactly three selected videos inside matching lesson sections.
  for (let unit = 0; unit < 25; unit++) {
    await page.locator("#chapterList .chapter").nth(unit).click();
    await page.waitForFunction(() => document.querySelectorAll("#reader .lesson-section").length > 0);
    const inlineAudit = await page.locator("#reader").evaluate(root => ({
      count: root.querySelectorAll(".bm-inline-video").length,
      nested: [...root.querySelectorAll(".bm-inline-video")].every(card => !!card.closest(".lesson-section")),
      tracksCorrect: [...root.querySelectorAll(".bm-inline-video")].every(card => {
        const label=card.querySelector(".bm-inline-video-meta span")?.textContent||"";
        const inSupport=!!card.closest(".bm-support-content");
        const inLesson=!!card.closest(".lesson-section");
        return inLesson && (label.includes("延伸") ? inSupport : !inSupport);
      }),
      videoBeforeNotes: [...root.querySelectorAll(".bm-inline-video-group")].every(group => group.nextElementSibling?.classList.contains("bm-lesson-explanation-label")),
      bottomSection: root.querySelectorAll(".bm-curated-video-study").length
    }));
    const expectedVideoCount = 3;
    const curriculumShell = await page.locator("#reader").evaluate(root => ({banner:!!root.querySelector(".bm-video-led-banner"),catalog:!!root.querySelector(".bm-official-video-index"),unassigned:root.querySelectorAll(".bm-unmapped-video").length,ids:[...root.querySelectorAll(".bm-inline-video [data-bm-video-id]")].map(button=>button.getAttribute("data-bm-video-id"))}));
    if (inlineAudit.count !== expectedVideoCount || !inlineAudit.nested || !inlineAudit.tracksCorrect || !inlineAudit.videoBeforeNotes || inlineAudit.bottomSection || !curriculumShell.banner || !curriculumShell.catalog || curriculumShell.unassigned || new Set(curriculumShell.ids).size !== expectedVideoCount) {
      throw new Error("Unit " + (unit + 1) + " video-led curriculum placement failed: " + JSON.stringify({inlineAudit,curriculumShell,expectedVideoCount}));
    }
  }

  await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#bm-home-menu.bm-home-editorial.bm-panel-active");
  await page.screenshot({ path: screenshotDir + "/homepage-desktop.png", fullPage: true });

  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-exam-cram"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-exam-cram")?.classList.contains("bm-panel-active"));
  if (await page.locator("#bmExamUnit option").count() !== 25) throw new Error("Exam cram center should provide all 25 units.");
  const examUnitTitles = await page.locator("#bmExamUnit option").allTextContents();
  if (!examUnitTitles[8]?.includes("植物的生殖與世代交替") ||
      !examUnitTitles[9]?.includes("基因表現調控與表觀遺傳") ||
      !examUnitTitles[10]?.includes("生物科技與基因工程") ||
      !examUnitTitles[11]?.includes("消化與營養吸收")) {
    throw new Error("The restored 25-unit curriculum sequence is misaligned: " + JSON.stringify(examUnitTitles.slice(7,13)));
  }
  await page.locator("#bmExamUnit").selectOption("8");
  if (!(await page.locator("#bmExamConcepts").innerText()).includes("雙重受精")) {
    throw new Error("Plant reproduction unit is missing its core concepts.");
  }
  await page.locator("#bmExamUnit").selectOption("9");
  if (!(await page.locator("#bmExamConcepts").innerText()).includes("操縱組")) {
    throw new Error("Gene regulation unit is missing its core concepts.");
  }
  await page.locator("#bmExamUnit").selectOption("11");
  if (await page.locator("#bmExamConcepts .bm-exam-concept").count() < 1) throw new Error("Exam cram center did not render unit concepts.");
  for (let unit = 0; unit < 25; unit++) {
    await page.locator("#bmExamUnit").selectOption(String(unit));
    const count = await page.locator("#bmExamQuestions .bm-exam-question").count();
    if (count < 1) throw new Error("Unit " + (unit + 1) + " does not have a ready-to-use assessment question.");
  }
  await page.locator("#bmExamUnit").selectOption("11");
  if (!(await page.locator("#bmExamUnitTitle").innerText()).includes("消化與營養吸收")) throw new Error("Exam cram unit selector did not load the correct chapter.");
  if (!(await page.locator("#bmExamConcepts").innerText()).includes("消化")) throw new Error("Exam cram review content for digestion is missing.");
  await page.locator("#bmExamOpenCourse").click();
  await page.waitForFunction(() => document.querySelector("#course")?.classList.contains("bm-panel-active"));
  await page.locator("#course .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));

  // Exercise the Study Desk import and local question-bank persistence.
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-study-desk"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-study-desk")?.classList.contains("bm-panel-active"));
  if (await page.locator("#bmTeacherAnalyze").count() !== 1) throw new Error("Teacher-note AI analysis control is missing.");
  await page.locator("#bmStudyNoteFiles").setInputFiles({
    name: "biology-notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("細胞膜與物質運輸\n細胞膜具有選擇性通透性。", "utf8")
  });
  await page.locator("#bmStudyImportNotes").click();
  await page.waitForFunction(() => document.querySelector("#bmStudyStatus")?.textContent.includes("已匯入 1 份筆記"));
  if (await page.locator("#bmStudyTitle").inputValue() !== "biology-notes") {
    throw new Error("Study Desk did not remove the imported file extension from the note title.");
  }
  if (!(await page.locator("#bmStudyNote").inputValue()).includes("細胞膜具有選擇性通透性")) {
    throw new Error("Study Desk did not convert imported text into an editable note.");
  }
  await page.locator("#bmStudyQuestion").fill("細胞膜具有何種通透特性？");
  await page.locator("#bmStudyChoices").fill("A. 完全通透\nB. 選擇性通透");
  await page.locator("#bmStudyAnswer").selectOption("1");
  await page.locator("#bmStudyAddQuestion").click();
  const savedQuestionCount = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("bm-study-question-bank") || "[]").length
  );
  if (savedQuestionCount !== 1) throw new Error("Study Desk question bank did not persist the new question.");
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector("#bm-study-desk")?.classList.contains("bm-panel-active"));
  if (!(await page.locator("#bmStudyQuestionList").innerText()).includes("細胞膜具有何種通透特性")) {
    throw new Error("Study Desk did not restore the saved question after reload.");
  }
  await page.locator("#bm-study-desk .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));

  // Exercise Learning Center backup restore and malformed-file rejection.
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-learning-center"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-learning-center")?.classList.contains("bm-panel-active"));
  const validBackup = {
    product: "Biology Master",
    version: 4,
    exportedAt: "2026-12-31T00:00:00.000Z",
    data: { mastery: { "0": 2, "8": 3 }, review: {}, quizHistory: [], unitStats: { "8": 4 }, wrongQuestions: [] }
  };
  await page.locator("#bmLcImport").setInputFiles({
    name: "biology-master-learning-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(validBackup), "utf8")
  });
  await page.waitForFunction(() => document.querySelector("#bmLcBackupStatus")?.textContent.includes("備份還原完成"));
  const restoredMastery = await page.evaluate(() => JSON.parse(localStorage.getItem("bm-learning-center-v5") || "{}").mastery?.["0"]);
  if (restoredMastery !== 2) throw new Error("Learning Center did not restore the valid backup data.");
  const migratedMastery = await page.evaluate(() => JSON.parse(localStorage.getItem("bm-learning-center-v5") || "{}").mastery?.["10"]);
  const migratedUnitStats = await page.evaluate(() => JSON.parse(localStorage.getItem("bm-learning-center-v5") || "{}").unitStats?.["10"]);
  if (migratedMastery !== 3 || migratedUnitStats !== 4) throw new Error("V4 backup progress did not migrate to the new Unit 11 index.");
  // Verify the quiz selector exposes all 25 units and reports the real bank size.
  if (await page.locator("#bmLcUnitFilter option").count() !== 26) {
    throw new Error("Learning Center quiz selector should contain 25 units plus the all-units option.");
  }
  await page.locator("#bmLcUnitFilter").selectOption("11");
  const digestiveQuestionCountText = await page.locator("#bmLcQuestionCount").innerText();
  const digestiveQuestionCount = Number(digestiveQuestionCountText.match(/本單元目前已建置：(\d+) 題/)?.[1] || 0);
  if (digestiveQuestionCount !== 123) {
    throw new Error("Digestive unit should expose its actual question count and match the verified live count of 123; found: " + digestiveQuestionCountText);
  }
  await page.locator("#bmLcUnitFilter").selectOption("2");
  if (!(await page.locator("#bmLcQuestionCount").innerText()).includes("4 題")) {
    throw new Error("Unit 3 question count does not reflect the expanded core question bank.");
  }
  await page.locator("#bmLcUnitFilter").selectOption("11");
  await page.locator("#bmLcImport").setInputFiles({
    name: "invalid-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ product: "Other App", version: 4, data: {} }), "utf8")
  });
  await page.waitForFunction(() => document.querySelector("#bmLcBackupStatus")?.textContent.includes("匯入失敗"));
  const masteryAfterInvalid = await page.evaluate(() => JSON.parse(localStorage.getItem("bm-learning-center-v5") || "{}").mastery?.["0"]);
  if (masteryAfterInvalid !== 2) throw new Error("Invalid backup import changed existing Learning Center data.");
  await page.locator("#bm-learning-center .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));

  // Exercise the real app-panel navigation and a representative long-form lesson.
  const courseCta = page.locator('#bm-home-menu a.bm-home-tile[href="#course"]');
  await courseCta.click();
  await page.waitForFunction(() => document.querySelector("#course")?.classList.contains("bm-panel-active"));
  if (!page.url().endsWith("#course")) throw new Error("Homepage course CTA did not navigate to the course panel.");

  const unitNineButton = page.locator("#chapterList .chapter").nth(8);
  await unitNineButton.scrollIntoViewIfNeeded();
  await unitNineButton.click();
  const unitNineTitle = await page.locator("#reader h2").first().textContent();
  if (!unitNineTitle?.includes("植物的生殖、發育與世代交替")) throw new Error("Unit 9 did not open correctly: " + unitNineTitle);
  await page.locator("#chapterList .chapter").nth(9).click();
  const unitTenTitle = await page.locator("#reader h2").first().textContent();
  if (!unitTenTitle?.includes("基因表現調控與表觀遺傳")) throw new Error("Unit 10 did not open correctly: " + unitTenTitle);
  const unitTwelveButton = page.locator("#chapterList .chapter").nth(11);
  await unitTwelveButton.scrollIntoViewIfNeeded();
  await unitTwelveButton.click();
  const unitTitle = await page.locator("#reader h2").first().textContent();
  if (!unitTitle?.includes("消化與營養吸收")) throw new Error("Unit 12 did not open correctly: " + unitTitle);
  const digestiveDuplicateIds = await page.evaluate(() => {
    const ids=[...document.querySelectorAll("#reader [id]")].map(el=>el.id);
    return [...new Set(ids.filter((id,index)=>ids.indexOf(id)!==index))];
  });
  if(digestiveDuplicateIds.length)throw new Error("Duplicate IDs in digestive chapter: "+digestiveDuplicateIds.join(", "));

  // Verify floating writing tools, fixed layout, touch rejection, page lock, eraser and pen-tip double tap.
  const inkRoot = page.locator("#bm-inline-ink-controls");
  if (await inkRoot.count() !== 1 || await page.locator("#reader .bm-inline-ink-toolbar").count() !== 0) {
    throw new Error("Writing controls must be a separate floating widget, not an in-flow lesson toolbar.");
  }
  if (!(await inkRoot.isVisible())) throw new Error("Writing launcher should be visible while the course panel is active.");
  const inkButtonStyle = await inkRoot.locator(".bm-ink-launch").evaluate(el => {
    const cs=getComputedStyle(el);return {background:cs.backgroundColor,radius:cs.borderRadius,blur:cs.backdropFilter};
  });
  if (!inkButtonStyle.background.includes("39, 105, 198") || inkButtonStyle.radius !== "999px" || inkButtonStyle.blur === "none") {
    throw new Error("Writing launcher should match the instant lookup pill style in blue: "+JSON.stringify(inkButtonStyle));
  }
  if (!(await inkRoot.evaluate(el => getComputedStyle(el).position === "fixed"))) {
    throw new Error("Floating writing controls are not fixed to the viewport.");
  }
  const inkLaunch = inkRoot.locator(".bm-ink-launch");
  await inkLaunch.click();
  const inkPanel = inkRoot.locator(".bm-ink-panel");
  if (!(await inkPanel.isVisible())) throw new Error("Floating writing panel did not expand.");
  await page.locator("#bmInlineInkToggle").click();
  if (!(await page.locator("body").evaluate(el => el.classList.contains("bm-ink-writing-active")))) {
    throw new Error("Writing mode did not activate.");
  }
  const inkScrollConfig = await page.locator("#reader .lesson-section .bm-inline-ink-canvas").first().evaluate(el => ({
    touchAction: getComputedStyle(el).touchAction,
    bodyOverflowY: getComputedStyle(document.body).overflowY
  }));
  if (!inkScrollConfig.touchAction.includes("pan-y") || inkScrollConfig.bodyOverflowY === "hidden") {
    throw new Error("Finger scrolling must remain available while stylus writing is enabled: " + JSON.stringify(inkScrollConfig));
  }
  const palmFiltering = await page.evaluate(() => {
    const canvas=document.querySelector("#reader .lesson-section .bm-inline-ink-canvas");
    const check=(radius)=>{const ev=new Event("touchstart",{bubbles:true,cancelable:true});Object.defineProperty(ev,"changedTouches",{value:[{radiusX:radius,radiusY:radius}]});canvas.dispatchEvent(ev);return ev.defaultPrevented;};
    return {palm:check(24),finger:check(7)};
  });
  if (!palmFiltering.palm || palmFiltering.finger) {
    throw new Error("Palm-sized touch contacts should be suppressed while ordinary finger contacts remain available: "+JSON.stringify(palmFiltering));
  }
  const inkRootBox = await inkRoot.boundingBox();
  const lookupBox = await page.locator("#bm-quick-term-lookup").boundingBox();
  if (!inkRootBox || !lookupBox || inkRootBox.y + inkRootBox.height >= lookupBox.y + 4) {
    throw new Error("Writing controls must be positioned above the instant lookup.");
  }
  const storageKey = await page.evaluate(() => "biology-master-inline-ink-11-0");
  await page.evaluate(() => localStorage.removeItem("biology-master-inline-ink-11-0"));
  await page.evaluate(() => {
    const canvas = document.querySelector("#reader .lesson-section .bm-inline-ink-canvas");
    canvas.setPointerCapture = () => {};
    const r = canvas.getBoundingClientRect(), x = r.left + 45, y = r.top + 45;
    const dispatch = (type, pointerType) => canvas.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, pointerId: 71, pointerType, clientX: x, clientY: y,
      buttons: type === "pointerup" ? 0 : 1
    }));
    dispatch("pointerdown", "touch");dispatch("pointermove", "touch");dispatch("pointerup", "touch");
  });
  const touchInk = await page.evaluate(key => localStorage.getItem(key), storageKey);
  if (touchInk) throw new Error("Touch input was incorrectly accepted as handwriting.");
  await page.evaluate(() => {
    const canvas = document.querySelector("#reader .lesson-section .bm-inline-ink-canvas");
    const r = canvas.getBoundingClientRect(), x = r.left + 45, y = r.top + 45;
    const dispatch = (type, px) => canvas.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, pointerId: 72, pointerType: "pen", clientX: px, clientY: y,
      buttons: type === "pointerup" ? 0 : 1
    }));
    dispatch("pointerdown", x);dispatch("pointermove", x + 35);dispatch("pointerup", x + 35);
  });
  let inkStrokes = await page.evaluate(key => JSON.parse(localStorage.getItem(key) || "[]"), storageKey);
  if (inkStrokes.length !== 1 || inkStrokes[0].mode !== "pen") {
    throw new Error("Pen input did not save a handwriting stroke.");
  }
  await page.locator("#bmInlineInkEraser").click();
  await page.evaluate(() => {
    const canvas = document.querySelector("#reader .lesson-section .bm-inline-ink-canvas");
    const r = canvas.getBoundingClientRect(), x = r.left + 45, y = r.top + 45;
    const dispatch = (type, px) => canvas.dispatchEvent(new PointerEvent(type, {
      bubbles: true, cancelable: true, pointerId: 73, pointerType: "pen", clientX: px, clientY: y,
      buttons: type === "pointerup" ? 0 : 1
    }));
    dispatch("pointerdown", x);dispatch("pointermove", x + 35);dispatch("pointerup", x + 35);
  });
  inkStrokes = await page.evaluate(key => JSON.parse(localStorage.getItem(key) || "[]"), storageKey);
  if (inkStrokes.length !== 2 || inkStrokes[1].mode !== "eraser") {
    throw new Error("Eraser mode did not save an erasing stroke.");
  }
  await page.locator("#bmInlineInkHighlighter").click();
  await page.evaluate(() => {
    const canvas = document.querySelector("#reader .lesson-section .bm-inline-ink-canvas");
    const r = canvas.getBoundingClientRect(), x = r.left + 120, y = r.top + 120;
    const dispatch = (type, px) => canvas.dispatchEvent(new PointerEvent(type, {
      bubbles:true,cancelable:true,pointerId:731,pointerType:"pen",clientX:px,clientY:y,
      buttons:type==="pointerup"?0:1
    }));
    dispatch("pointerdown",x);dispatch("pointermove",x+42);dispatch("pointerup",x+42);
  });
  inkStrokes = await page.evaluate(key => JSON.parse(localStorage.getItem(key) || "[]"), storageKey);
  if (inkStrokes.length !== 3 || inkStrokes[2].mode !== "highlighter" || inkStrokes[2].width < 12) {
    throw new Error("Highlighter mode did not save a broad translucent marker stroke.");
  }
  if (await page.locator("#bmInlineInkHighlighter").getAttribute("aria-pressed") !== "true") {
    throw new Error("Highlighter mode selection state is incorrect.");
  }
  await page.locator("#bmInlineInkPen").click();
  await page.waitForTimeout(420);
  await page.evaluate(() => {
    const canvas = document.querySelector("#reader .lesson-section .bm-inline-ink-canvas");
    canvas.setPointerCapture = () => {};
    const r = canvas.getBoundingClientRect(), x = r.left + 85, y = r.top + 85;
    const tap = pointerId => {
      canvas.dispatchEvent(new PointerEvent("pointerdown", { bubbles:true,cancelable:true,pointerId,pointerType:"pen",clientX:x,clientY:y,buttons:1 }));
      canvas.dispatchEvent(new PointerEvent("pointerup", { bubbles:true,cancelable:true,pointerId,pointerType:"pen",clientX:x,clientY:y,buttons:0 }));
    };
    tap(74);tap(75);
  });
  if (await page.locator("#bmInlineInkEraser").getAttribute("aria-pressed") !== "true") {
    throw new Error("Two rapid pen-tip taps did not toggle eraser mode.");
  }
  await page.locator("#bmInlineInkToggle").click();
  if (await page.locator("body").evaluate(el => el.classList.contains("bm-ink-writing-active"))) {
    throw new Error("Writing mode state was not cleared after finishing handwriting.");
  }
  await inkRoot.locator(".bm-ink-close").click();
  if (await inkPanel.isVisible()) throw new Error("Floating writing panel did not collapse.");

  // The former chapter-export shortcut is now a persistent quick memo.

  const timerButton = page.locator("#bmStudyTimer");
  if (await timerButton.count() !== 1) throw new Error("Pomodoro study timer shortcut is missing.");
  await timerButton.click();
  const timerPanel = page.locator("#bm-study-timer");
  if (!(await timerPanel.evaluate(el => el.classList.contains("open")))) throw new Error("Pomodoro timer did not open.");
  if ((await page.locator("#bmTimerTime").innerText()) !== "25:00") throw new Error("Pomodoro focus duration should default to 25 minutes.");
  await page.locator("#bmTimerFocusMinutes").fill("37");
  await page.locator("#bmTimerFocusMinutes").dispatchEvent("change");
  if ((await page.locator("#bmTimerTime").innerText()) !== "37:00") throw new Error("Custom Pomodoro focus duration was not applied.");
  await page.locator("#bmTimerBreakMinutes").fill("8");
  await page.locator("#bmTimerBreakMinutes").dispatchEvent("change");
  await page.locator('#bm-study-timer [data-mode="break"]').click();
  if ((await page.locator("#bmTimerTime").innerText()) !== "08:00") throw new Error("Custom Pomodoro break duration was not applied.");
  await page.locator("#bmTimerStart").click();
  if ((await page.locator("#bmTimerStart").innerText()) !== "暫停") throw new Error("Pomodoro timer did not start.");
  await page.locator("#bmTimerStart").click();
  await page.locator("#bmTimerReset").click();
  if ((await page.locator("#bmTimerTime").innerText()) !== "08:00") throw new Error("Pomodoro timer reset failed.");
  const memoButton = page.locator("#bmNotabilityExport");
  if (!(await memoButton.innerText()).includes("筆記")) throw new Error("Quick memo shortcut label is missing.");
  await memoButton.click();
  const memoPanel = page.locator("#bm-instant-memo");
  await memoPanel.waitFor({state:"visible"});
  if (!(await memoPanel.evaluate(el => el.classList.contains("open")))) throw new Error("Quick memo did not open.");
  const memoText = page.locator("#bmInstantMemoText");
  await memoText.fill("測試即時備忘錄");
  await page.waitForTimeout(250);
  if (await page.evaluate(() => localStorage.getItem("biology-master-quick-note")) !== "測試即時備忘錄") {
    throw new Error("Quick memo did not auto-save its contents.");
  }
  const memoHead = memoPanel.locator(".bm-memo-head");
  await memoHead.dispatchEvent("pointerdown", {pointerId:101,clientY:100});
  await memoHead.dispatchEvent("pointerup", {pointerId:101,clientY:170});
  if (await memoPanel.evaluate(el => el.classList.contains("open"))) throw new Error("Swiping down did not dismiss the quick memo.");
  await page.evaluate(() => localStorage.removeItem("biology-master-quick-note"));

  const imageAudit = await page.locator("#reader .digestive-atlas img").evaluateAll(images =>
    images.map(image => ({
      src: image.getAttribute("src") || "",
      alt: image.getAttribute("alt") || "",
      sourceLink: image.closest("a")?.getAttribute("href") || ""
    }))
  );
  if (imageAudit.length !== 4) throw new Error("Unit 12 must include four sourced anatomy images; found " + imageAudit.length);
  for (const image of imageAudit) {
    if (!image.src.startsWith("https://") || !image.alt.trim() || image.sourceLink !== image.src) {
      throw new Error("Unit 12 image source/alt-text metadata is incomplete: " + JSON.stringify(image));
    }
  }
  if (!(await page.locator("#reader").evaluate(el => el.classList.contains("digestive-reader")))) {
    throw new Error("Digestive reader styling did not activate for Unit 12.");
  }

  // Verify the four sourced anatomy figures actually decode, not only that
  // their URLs and alt text exist in the DOM.
  const imageLoads = await page.locator("#reader .digestive-atlas img").evaluateAll(images =>
    Promise.all(images.map(image => new Promise(resolve => {
      image.loading = "eager";
      const finish = () => resolve({
        src: image.currentSrc || image.src,
        loaded: image.complete && image.naturalWidth > 0,
        width: image.naturalWidth
      });
      if (image.complete) finish();
      else {
        image.addEventListener("load", finish, { once: true });
        image.addEventListener("error", finish, { once: true });
        setTimeout(finish, 20000);
      }
    })))
  );
  if (imageLoads.some(image => !image.loaded)) {
    throw new Error("One or more Unit 12 anatomy images failed to load: " + JSON.stringify(imageLoads));
  }

  // Exercise the real Unit 12 interactive physiology controls.
  await page.locator('.digestive-choice[data-enzyme="trypsin"]').click();
  if (!(await page.locator("#enzymeName").innerText()).includes("Trypsin")) {
    throw new Error("Digestive enzyme selector did not update the selected enzyme.");
  }
  const secretinTab = page.locator('#reader .digestive-hormone-tab[data-hormone="secretin"]');
  if (await secretinTab.count() !== 1) {
    throw new Error("Secretin control is missing from the rendered Unit 12 reader.");
  }
  await secretinTab.click();
  if (!(await page.locator("#hormoneName").innerText()).includes("Secretin") ||
      !(await page.locator("#hormoneAction").innerText()).includes("HCO₃")) {
    throw new Error("Secretin hormone interaction did not update its physiology details.");
  }
  await page.locator('.digestive-route-tab[data-route="lipid"]').click();
  if (!(await page.locator("#routeExplanation").innerText()).includes("乳糜微粒") ||
      !(await page.locator("#routeFlow").innerText()).includes("Lacteal")) {
    throw new Error("Lipid absorption route did not update its explanation and transport path.");
  }
  await page.locator("#reader .atlas-tab").nth(2).click();
  if (!(await page.locator("#atlasTitle").innerText()).includes("Ileum")) {
    throw new Error("Interactive intestine atlas did not switch to the ileum.");
  }

  // Verify the in-reader instant terminology lookup, live filtering and selection helper.
  const lookupLaunch = page.locator("#bm-quick-term-lookup .bm-quick-term-launch");
  if (await lookupLaunch.count() !== 1) throw new Error("Instant terminology lookup launcher is missing.");
  const lookupRoot = page.locator("#bm-quick-term-lookup");
  const penRoot = page.locator("#bm-inline-ink-controls");
  if (await penRoot.count() !== 1) throw new Error("Pen tools launcher is missing from the right-side dock.");
  const lookupPosition = await lookupRoot.evaluate(el => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el), button = el.querySelector(".bm-quick-term-launch");
    const pen = document.querySelector("#bm-inline-ink-controls").getBoundingClientRect();
    return { position: cs.position, right: innerWidth-r.right, penRight: innerWidth-pen.right,
      centerY: r.top+r.height/2, penCenterY: pen.top+pen.height/2,
      background: getComputedStyle(button).backgroundColor, blur: getComputedStyle(button).backdropFilter };
  });
  if (lookupPosition.position !== "fixed" || lookupPosition.right > 25 ||
      Math.abs(lookupPosition.right-lookupPosition.penRight) > 1 ||
      Math.abs((lookupPosition.centerY-lookupPosition.penCenterY)-60) > 3 ||
      !(Number(lookupPosition.background.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([0-9.]+)\)/)?.[1]) < 1) || lookupPosition.blur === "none") {
    throw new Error("Instant lookup must be right-aligned with the pen, directly below it: " + JSON.stringify(lookupPosition));
  }
  const lookupBefore = await lookupRoot.boundingBox();
  await lookupLaunch.dispatchEvent("pointerdown", { pointerId: 91, pointerType: "mouse", button: 0, clientX: lookupBefore.x+10, clientY: lookupBefore.y+10 });
  await lookupLaunch.dispatchEvent("pointermove", { pointerId: 91, pointerType: "mouse", button: 0, clientX: lookupBefore.x-80, clientY: lookupBefore.y-80 });
  await lookupLaunch.dispatchEvent("pointerup", { pointerId: 91, pointerType: "mouse", button: 0, clientX: lookupBefore.x-80, clientY: lookupBefore.y-80 });
  const lookupAfter = await lookupRoot.boundingBox();
  if (Math.abs(lookupAfter.x-lookupBefore.x)>1 || Math.abs(lookupAfter.y-lookupBefore.y)>1) {
    throw new Error("Instant lookup moved after pointer movement; it must remain pinned.");
  }
  await lookupLaunch.click();
  const lookupInput = page.locator("#bm-quick-term-input");
  await lookupInput.fill("Lacteal");
  if (!(await page.locator("#bm-quick-term-results").innerText()).includes("乳糜管")) {
    throw new Error("Instant terminology lookup did not return the Lacteal glossary entry.");
  }
  const lookupResult = page.locator("#bm-quick-term-results .bm-quick-term-result").first();
  if (await lookupResult.count() !== 1) {
    throw new Error("Instant terminology lookup did not render a selectable glossary result.");
  }
  await lookupResult.click();
  const lookupDefinition = page.locator("#bm-quick-term-results .bm-quick-term-definition");
  await lookupDefinition.waitFor({ state: "visible", timeout: 5000 });
  if (!(await lookupDefinition.innerText()).includes("lymphatic capillary")) {
    throw new Error("Instant terminology lookup did not display the selected term definition.");
  }
  const supplementaryReference = page.locator("#reader .bm-support-sections");
  if (await supplementaryReference.count() && !(await supplementaryReference.evaluate(el => el.open))) {
    await supplementaryReference.locator("summary").click();
  }
  await page.evaluate(() => {
    const node = document.querySelector("#routeFlow");
    if (!node || !node.innerText.includes("Lacteal")) throw new Error("Visible lipid route does not contain the Lacteal term for selection testing.");
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  });
  await page.locator(".bm-quick-term-selection").click();
  if (!(await lookupInput.inputValue()).includes("Lacteal")) {
    throw new Error("Instant lookup could not import the highlighted term from the lesson.");
  }

  for (const [term, expected] of [
    ["Countercurrent multiplier", "逆流倍增機制"],
    ["P680", "反應中心葉綠素"],
    ["MHC class II", "第二類 MHC"],
    ["CRISPR-Cas9", "基因編輯"],
    ["Hardy-Weinberg equilibrium", "哈溫平衡"],
    ["Saltatory conduction", "跳躍式傳導"],
    ["Vascular cambium", "維管形成層"],
    ["Net primary productivity", "淨初級生產力"],
    ["Archegonium", "頸卵器"]
  ]) {
    await lookupInput.fill(term);
    if (!(await page.locator("#bm-quick-term-results").innerText()).includes(expected)) {
      throw new Error("Cross-unit glossary lookup failed for " + term + " (" + expected + ").");
    }
  }

  // Verify Chapter 12 has a genuinely expanded, searchable bilingual glossary.
  await page.locator('a[href="#glossary"]').first().click();
  await page.waitForFunction(() => document.querySelector("#glossary")?.classList.contains("bm-panel-active"));
  await page.locator("#vocabUnit").selectOption("消化與營養吸收");
  const digestiveGlossarySummary = await page.locator("#glossaryEnhanced .vocab-summary").innerText();
  const digestiveGlossaryCount = Number(digestiveGlossarySummary.match(/顯示 (\d+) \/ (\d+)/)?.[1] || 0);
  if (digestiveGlossaryCount < 330) {
    throw new Error("Chapter 12 glossary should contain at least 330 detailed entries; found " + digestiveGlossaryCount + ". " + digestiveGlossarySummary);
  }
  await page.locator("#termSearch").fill("SGLT1");
  const sgltEntry = page.locator("#glossaryEnhanced .vocab-card").first();
  if (!(await sgltEntry.innerText()).includes("鈉－葡萄糖共同運輸蛋白") ||
      !(await sgltEntry.innerText()).includes("次級主動運輸")) {
    throw new Error("The expanded glossary is missing the detailed SGLT1 bilingual definition.");
  }
  await page.locator("#termSearch").fill("Hepatic portal vein");
  if (!(await page.locator("#glossaryEnhanced .vocab-card").first().innerText()).includes("肝門靜脈")) {
    throw new Error("The glossary is missing the canonical Hepatic portal vein entry.");
  }
  await page.locator("#vocabUnit").selectOption("ALL");
  await page.locator("#termSearch").fill("Protein");
  const proteinCard = page.locator("#glossaryEnhanced .vocab-card").first();
  if (!(await proteinCard.locator(".vocab-related-link").count())) {
    throw new Error("The glossary is missing concept relationship links for Protein.");
  }
  await proteinCard.locator(".vocab-related-link").filter({hasText:"Enzyme"}).click();
  if (await page.locator("#termSearch").inputValue() !== "Enzyme" ||
      !(await page.locator("#glossaryEnhanced .vocab-card").first().innerText()).includes("Enzyme")) {
    throw new Error("Clicking a related concept must navigate to its glossary definition.");
  }
  await page.locator("#termSearch").fill("");
  await page.locator("#vocabUnit").selectOption("消化與營養吸收");
  await page.locator('a[href="#course"]').first().click();
  await page.waitForFunction(() => document.querySelector("#course")?.classList.contains("bm-panel-active"));

  // Complete official video catalog is distinct from the three curated inline clips.
  await page.locator(".chapter").nth(0).click();
  await page.waitForSelector(".bm-official-video-index");
  if (!(await page.locator(".bm-official-video-index").textContent()).includes("高一必修生物")) throw new Error("Unit 1 complete video catalog label is missing.");
  const unitOneCatalogHref = await page.locator(".bm-official-video-index a").getAttribute("href");
  if (!unitOneCatalogHref?.endsWith("/00")) throw new Error("Unit 1 official catalog link is incorrect.");
  await page.locator(".chapter").nth(11).click();
  await page.waitForSelector(".bm-official-video-index");
  if (!(await page.locator(".bm-official-video-index").textContent()).includes("選修生物（三）")) throw new Error("Unit 12 complete video catalog label is incorrect.");
  // Unit 21 plant-hormone visual is embedded in the matching lesson section.
  await page.locator(".chapter").nth(20).click();
  await page.waitForFunction(() => document.querySelector('#reader .lesson-section h3')?.textContent.includes("植物激素"));
  if (await page.locator('#reader .lesson-section .lesson-concept-figure').count() !== 1) throw new Error("Plant hormone diagram is not embedded in its matching lesson section.");
  // Unit 12 digestive hormone lab exposes seven working hormone profiles.
  await page.locator(".chapter").nth(11).click();
  await page.waitForFunction(() => document.querySelectorAll(".digestive-hormone-tab").length === 7);
  await page.locator('.digestive-hormone-tab[data-hormone="motilin"]').click();
  if (!(await page.locator("#hormoneName").textContent()).includes("胃動素")) throw new Error("Motilin profile did not update.");
  await page.locator('.digestive-hormone-tab[data-hormone="somatostatin"]').click();
  if (!(await page.locator("#hormoneName").textContent()).includes("體抑素")) throw new Error("Somatostatin profile did not update.");
  // Verify expanded endocrine, excretion, immune and reproductive video sequences against the official catalog.
  const auditedVideoSets = [
    { chapter: 14, ids: ["iTqS2721NxI","3T4LsNx6jxs","jtk7fVhH5x0"] },
    { chapter: 15, ids: ["75oSZJ1n9so","ODwODCTVtjY","kowInt8sP5I"] },
    { chapter: 17, ids: ["XvvuNnNHItA","IQejrx786Cg","KblG1wGVbAI"] },
    { chapter: 18, ids: ["_YgUl1zFBkI","AthnEQ9n5PY","oP1mZHc4b4g"] }
  ];
  for (const set of auditedVideoSets) {
    await page.locator(".chapter").nth(set.chapter).click();
    await page.waitForFunction(() => document.querySelectorAll("#reader .bm-inline-video").length > 0);
    const renderedVideoIds = await page.locator("#reader .bm-inline-video .bm-video-play").evaluateAll(buttons =>
      buttons.map(button => button.getAttribute("data-bm-video-id"))
    );
    if (renderedVideoIds.length !== set.ids.length || renderedVideoIds.length > 3 || set.ids.some(id => !renderedVideoIds.includes(id))) {
      throw new Error("Unit " + (set.chapter + 1) + " does not render its complete audited official-catalog video set: " + JSON.stringify(renderedVideoIds));
    }
    if (await page.locator("#reader .bm-inline-video").evaluateAll(cards => cards.some(card => !card.closest(".lesson-section")))) {
      throw new Error("Unit " + (set.chapter + 1) + " contains a video outside its matching lesson sections.");
    }
  }


  // Tablet and phone checks: verify no horizontal clipping on actual rendered panels.
  for (const width of [1024, 820, 768, 390, 360]) {
    await page.setViewportSize({ width, height: width <= 390 ? 844 : 1024 });
await page.locator("#course").evaluate(el => el.scrollIntoView({ block: "start" }));
    await page.waitForFunction(() => {
      const pen = document.querySelector("#bm-inline-ink-controls");
      const lookup = document.querySelector("#bm-quick-term-lookup");
      return !!pen && !!lookup && !pen.hidden && !lookup.hidden;
    });
    await page.waitForTimeout(120);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      course: Math.round(document.querySelector("#course").getBoundingClientRect().width),
      reader: Math.round(document.querySelector("#reader").getBoundingClientRect().width)
    }));
    if (dimensions.document > dimensions.viewport + 2) {
      throw new Error("Horizontal overflow at " + width + "px: " + JSON.stringify(dimensions));
    }
    if (dimensions.course > dimensions.viewport + 2 || dimensions.reader > dimensions.course + 2) {
      throw new Error("Course panel geometry is invalid at " + width + "px: " + JSON.stringify(dimensions));
    }
    const dock = await page.evaluate(() => {
      const pen = document.querySelector("#bm-inline-ink-controls");
      const lookup = document.querySelector("#bm-quick-term-lookup");
      if (!pen || !lookup || pen.hidden || lookup.hidden) return null;
      const p = pen.getBoundingClientRect(), l = lookup.getBoundingClientRect();
      return { penRight: innerWidth-p.right, lookupRight: innerWidth-l.right,
        verticalGap: l.top+l.height/2-(p.top+p.height/2) };
    });
    if (!dock || Math.abs(dock.penRight-dock.lookupRight)>1 || Math.abs(dock.verticalGap-60)>3) {
      throw new Error("Pen and instant lookup must remain aligned in the right-side dock at " + width + "px: " + JSON.stringify(dock));
    }
    if (width === 820) {
      await page.screenshot({ path: screenshotDir + "/unit-12-tablet-820.png", fullPage: true });
    }
  }

  // Close floating utilities before navigating away so they cannot intercept the back control.
  const lookupClose = page.locator(".bm-quick-term-close");
  if (await lookupClose.isVisible()) await lookupClose.evaluate(el => el.click());
  if (await page.locator("#bm-study-timer").evaluate(el => el.classList.contains("open"))) {
    await timerButton.evaluate(el => el.click());
  }
  await page.locator("#course .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-exam-cram"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-exam-cram")?.classList.contains("bm-panel-active"));
  for (const width of [390,360]) {
    await page.setViewportSize({width,height:844});
    const examDimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth,section:Math.round(document.querySelector("#bm-exam-cram").getBoundingClientRect().width)}));
    if(examDimensions.document>examDimensions.viewport+2||examDimensions.section>examDimensions.viewport+2)throw new Error("Exam review panel has horizontal overflow at "+width+"px: "+JSON.stringify(examDimensions));
  }
  await page.locator("#bm-exam-cram .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await page.waitForFunction(() => document.querySelector("#bm-inline-ink-controls")?.hidden === true);
  if (await inkRoot.isVisible()) throw new Error("Writing launcher must be hidden outside the course panel.");
  if (pageErrors.length) throw new Error("Browser runtime errors: " + pageErrors.join(" | "));
  console.log("Browser smoke test passed: V8/V10 stylesheets, Study Desk import and persistence, Learning Center backup restore, real per-unit question counts, invalid-file protection, 330+ Chapter 12 glossary entries, cross-unit terminology lookup, course-only blue stylus controls, palm-aware touch filtering with finger scrolling, eraser and pen-tip double-tap switching, homepage, 25 units, Unit 9, Unit 10 and Unit 12, digestive image decoding and enzyme/absorption/hormone/intestinal-atlas interactions, panel navigation, 1024/820/768/390/360px layouts. Screenshots saved to artifacts/interface-review.");
} finally {
  await browser.close();
}
