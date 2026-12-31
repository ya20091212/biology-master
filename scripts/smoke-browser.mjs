import { chromium } from "playwright";
import fs from "node:fs";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const pageErrors = [];
const screenshotDir = "artifacts/interface-review";
fs.mkdirSync(screenshotDir, { recursive: true });
page.on("pageerror", error => pageErrors.push(error.message));

try {
  const response = await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error("Homepage did not return HTTP 200.");

  await page.waitForSelector("#bm-home-menu.bm-home-editorial.bm-panel-active");
  const v7Stylesheet = await page.evaluate(() =>
    [...document.styleSheets].some(sheet => sheet.href?.includes("biology-interface-v7.css"))
  );
  if (!v7Stylesheet) throw new Error("V7 stylesheet did not load in the browser.");
  const visualTokens = await page.evaluate(() => ({
    background: getComputedStyle(document.body).backgroundColor,
    font: getComputedStyle(document.body).fontFamily,
    heroFont: getComputedStyle(document.querySelector(".bm-home-intro h1")).fontFamily
  }));
  if (!visualTokens.font.includes("DM Sans") || !visualTokens.heroFont.includes("Noto Serif TC")) {
    throw new Error("V7 typography tokens are not applied: " + JSON.stringify(visualTokens));
  }

  for (const selector of [
    "#bm-study-desk", "#course", "#quiz", "#glossary",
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
  if (unitCount !== 23) throw new Error("Expected 23 course units but found " + unitCount);
  await page.screenshot({ path: screenshotDir + "/homepage-desktop.png", fullPage: true });

  // Exercise the Study Desk import and local question-bank persistence.
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-study-desk"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-study-desk")?.classList.contains("bm-panel-active"));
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
    data: { mastery: { "0": 2 }, review: {}, quizHistory: [], unitStats: {}, wrongQuestions: [] }
  };
  await page.locator("#bmLcImport").setInputFiles({
    name: "biology-master-learning-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(validBackup), "utf8")
  });
  await page.waitForFunction(() => document.querySelector("#bmLcBackupStatus")?.textContent.includes("備份還原完成"));
  const restoredMastery = await page.evaluate(() => JSON.parse(localStorage.getItem("bm-learning-center-v4") || "{}").mastery?.["0"]);
  if (restoredMastery !== 2) throw new Error("Learning Center did not restore the valid backup data.");
  await page.locator("#bmLcImport").setInputFiles({
    name: "invalid-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({ product: "Other App", version: 4, data: {} }), "utf8")
  });
  await page.waitForFunction(() => document.querySelector("#bmLcBackupStatus")?.textContent.includes("匯入失敗"));
  const masteryAfterInvalid = await page.evaluate(() => JSON.parse(localStorage.getItem("bm-learning-center-v4") || "{}").mastery?.["0"]);
  if (masteryAfterInvalid !== 2) throw new Error("Invalid backup import changed existing Learning Center data.");
  await page.locator("#bm-learning-center .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));

  // Exercise the real app-panel navigation and a representative long-form lesson.
  const courseCta = page.locator('#bm-home-menu a.bm-home-tile[href="#course"]');
  await courseCta.click();
  await page.waitForFunction(() => document.querySelector("#course")?.classList.contains("bm-panel-active"));
  if (!page.url().endsWith("#course")) throw new Error("Homepage course CTA did not navigate to the course panel.");

  // Open every course unit once so the smoke test catches empty or broken lesson renders,
  // not only a correct chapter count and the representative Unit 10 lesson.
  let previousUnitTitle = "";
  for (let unitIndex = 0; unitIndex < unitCount; unitIndex += 1) {
    const unitButton = page.locator("#chapterList .chapter").nth(unitIndex);
    const unitLabel = (await unitButton.innerText()).trim();
    await unitButton.scrollIntoViewIfNeeded();
    await unitButton.click();
    await page.waitForFunction(previous => {
      const title = document.querySelector("#reader h2")?.textContent?.trim();
      return Boolean(title && title !== previous);
    }, previousUnitTitle);
    const renderedTitle = (await page.locator("#reader h2").first().innerText()).trim();
    const renderedContent = (await page.locator("#reader").innerText()).trim();
    if (!renderedTitle || renderedContent.length < 50) {
      throw new Error("Course unit did not render usable lesson content: " +
        (unitLabel || "unit " + (unitIndex + 1)) + " / " + renderedTitle);
    }
    previousUnitTitle = renderedTitle;
  }

  const unitTenButton = page.locator("#chapterList .chapter").nth(9);
  await unitTenButton.scrollIntoViewIfNeeded();
  await unitTenButton.click();
  const unitTitle = await page.locator("#reader h2").first().textContent();
  if (!unitTitle?.includes("消化與營養吸收")) throw new Error("Unit 10 did not open correctly: " + unitTitle);
  if (!(await page.locator("#reader").evaluate(el => el.classList.contains("digestive-reader")))) {
    throw new Error("Digestive reader styling did not activate for Unit 10.");
  }
  for (const selector of [
    "#reader .digestive-lab",
    "#reader .digestive-hormone-lab",
    "#reader .digestive-source-atlas",
    "#reader .digestive-atlas"
  ]) {
    if (!(await page.locator(selector).count())) {
      throw new Error("Unit 10 visual module was not rendered: " + selector);
    }
  }

  // Exercise the interactive digestion modules, not just the Unit 10 title.
  const bileChoice = page.locator('.digestive-choice[data-enzyme="bile"]');
  await bileChoice.click();
  if (!(await page.locator("#enzymeRegion").innerText()).includes("NOT AN ENZYME")) {
    throw new Error("Bile selection did not explain that bile salts are not enzymes.");
  }
  if (!(await page.locator("#enzymeProducts").innerText()).includes("不進行酵素水解")) {
    throw new Error("Bile selection did not update the mechanism explanation.");
  }

  await page.locator('.digestive-choice[data-enzyme="trypsin"]').click();
  if (!(await page.locator("#enzymeSite").innerText()).includes("enteropeptidase")) {
    throw new Error("Trypsin selection did not explain enteropeptidase activation.");
  }

  await page.locator('.digestive-route-tab[data-route="lipid"]').click();
  const lipidRoute = await page.locator("#routeFlow").innerText();
  if (!lipidRoute.includes("乳糜管") || !lipidRoute.includes("淋巴")) {
    throw new Error("Long-chain lipid absorption route did not render the lymphatic pathway.");
  }
  if (!(await page.locator("#routeExplanation").innerText()).includes("短鏈")) {
    throw new Error("Lipid route did not distinguish short-/medium-chain fatty-acid transport.");
  }

  await page.locator('.atlas-tab[data-atlas="4"]').click();
  if (!(await page.locator("#atlasTitle").innerText()).includes("單醣運輸") ||
      !(await page.locator("#atlasKey").innerText()).includes("SGLT1")) {
    throw new Error("Small-intestine atlas did not update the monosaccharide transport panel.");
  }

  const hormoneCases = [
    ["gastrin", "胃泌素"],
    ["secretin", "分泌素"],
    ["cck", "膽囊收縮素"],
    ["gip", "葡萄糖依賴性促胰島素多肽"],
    ["glp1", "類升糖素胜肽-1"]
  ];
  if (await page.locator(".digestive-hormone-tab").count() !== hormoneCases.length) {
    throw new Error("Digestive hormone lab did not render all five hormone choices.");
  }
  for (const [hormone, expectedName] of hormoneCases) {
    const tab = page.locator('.digestive-hormone-tab[data-hormone="' + hormone + '"]');
    await tab.click();
    if (!(await page.locator("#hormoneName").innerText()).includes(expectedName) ||
        await tab.getAttribute("aria-pressed") !== "true") {
      throw new Error("Digestive hormone interaction failed for " + hormone + ".");
    }
  }
  if (!(await page.locator("#hormoneAction").innerText()).includes("胃排空") &&
      !(await page.locator("#hormoneAction").innerText()).includes("胰島素")) {
    throw new Error("Digestive hormone action panel did not update.");
  }


  // Exercise the main study workflows without relying on external APIs or user files.
  const quizTile = page.locator('#bm-home-menu a.bm-home-tile[href="#quiz"]');
  await page.locator("#course .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await quizTile.click();
  await page.waitForFunction(() => document.querySelector("#quiz")?.classList.contains("bm-panel-active"));
  await page.waitForFunction(() => document.querySelector("#question")?.textContent?.trim().length > 0);
  const quizChoice = page.locator("#choices button").first();
  if (!(await quizChoice.count())) throw new Error("Quiz choices did not render.");
  await quizChoice.click();
  await page.waitForFunction(() => !document.querySelector("#explain")?.hidden);
  if (await page.locator("#next").isDisabled()) throw new Error("Quiz did not enable the next-question control after answering.");

  await page.locator("#quiz .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await page.locator('#bm-home-menu a.bm-home-tile[href="#glossary"]').click();
  await page.waitForFunction(() => document.querySelector("#glossary")?.classList.contains("bm-panel-active"));
  await page.waitForFunction(() => document.querySelector("#termGroups")?.children.length > 0);
  const glossaryBefore = await page.locator("#termGroups").innerText();
  await page.locator("#termSearch").fill("ATP");
  await page.waitForTimeout(150);
  const glossaryAfter = await page.locator("#termGroups").innerText();
  if (glossaryAfter === glossaryBefore) throw new Error("Glossary search did not update the results.");

  await page.locator("#glossary .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-study-desk"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-study-desk")?.classList.contains("bm-panel-active"));
  await page.locator("#bmStudyNote").fill("Browser QA note: cell membranes regulate selective transport.");
  if (!(await page.locator("#bmStudyNote").inputValue()).includes("selective transport")) {
    throw new Error("Study Desk note editor did not retain entered text.");
  }

  await page.locator("#bm-study-desk .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm-learning-center"]').click();
  await page.waitForFunction(() => document.querySelector("#bm-learning-center")?.classList.contains("bm-panel-active"));
  const flashcardPrompt = await page.locator("#bmLcMeaning").innerText();
  await page.locator("#bmLcFlip").click();
  const flashcardMeaning = await page.locator("#bmLcMeaning").innerText();
  const flashcardDefinition = await page.locator("#bmLcDefinition").innerText();
  if (flashcardMeaning === flashcardPrompt || flashcardMeaning.includes("先在心中") ||
      flashcardDefinition.includes("翻開卡片")) {
    throw new Error("Learning-center flashcard did not reveal its meaning and definition.");
  }

  await page.locator("#bm-learning-center .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await page.locator('#bm-home-menu a.bm-home-tile[href="#bm4-lab"]').click();
  await page.waitForFunction(() => document.querySelector("#bm4-lab")?.classList.contains("bm-panel-active"));
  await page.locator('#bm4-lab [data-bm4="neuron"]').click();
  if (await page.locator('#bm4-lab [data-bm4-panel="neuron"]').evaluate(el => !el.classList.contains("active"))) {
    throw new Error("Physiology lab did not switch to the neuron simulation.");
  }


  // Return to Unit 10 before testing tablet and phone layouts.
  await page.locator("#bm4-lab .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  await page.locator('#bm-home-menu a.bm-home-tile[href="#course"]').click();
  await page.waitForFunction(() => document.querySelector("#course")?.classList.contains("bm-panel-active"));
  await page.locator("#chapterList .chapter").nth(9).click();
  await page.waitForFunction(() => document.querySelector("#reader")?.classList.contains("digestive-reader"));

  // Tablet and phone checks: verify no horizontal clipping on actual rendered panels.
  for (const width of [1024, 820, 768, 390]) {
    await page.setViewportSize({ width, height: width <= 390 ? 844 : 1024 });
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
    if (width === 820) {
      await page.screenshot({ path: screenshotDir + "/unit-10-tablet-820.png", fullPage: true });
    }
    if (width === 390) {
      const dock = await page.locator(".bm-tools").evaluate(el => {
        const rect = el.getBoundingClientRect();
        return {
          direction: getComputedStyle(el).flexDirection,
          left: rect.left,
          right: rect.right,
          viewport: document.documentElement.clientWidth
        };
      });
      if (dock.direction !== "row" || dock.left < 8 || dock.right > dock.viewport - 8) {
        throw new Error("Mobile utility dock is not compact or centered: " + JSON.stringify(dock));
      }
      await page.screenshot({ path: screenshotDir + "/unit-10-mobile-390.png", fullPage: true });
    }
  }

  await page.locator("#course .bm-app-back").click();
  await page.waitForFunction(() => document.querySelector("#bm-home-menu")?.classList.contains("bm-panel-active"));
  if (pageErrors.length) throw new Error("Browser runtime errors: " + pageErrors.join(" | "));
  console.log("Browser smoke test passed: V7 typography, Study Desk import and persistence, Learning Center backup restore and invalid-file protection, homepage, 23 units, Unit 10, panel navigation, 1024/820/768/390px layouts. Screenshots saved to artifacts/interface-review.");
} finally {
  await browser.close();
}
