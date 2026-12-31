import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

try {
  const response = await page.goto("http://127.0.0.1:4173/", { waitUntil: "domcontentloaded" });
  if (!response?.ok()) throw new Error("Homepage did not return HTTP 200.");

  await page.waitForSelector("#bm-home-menu.bm-home-editorial");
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
  const visibilityBefore = await page.evaluate(() => {
    const describe = el => {
      if (!el) return null;
      const css = getComputedStyle(el), rect = el.getBoundingClientRect();
      return { display: css.display, visibility: css.visibility, opacity: css.opacity,
        width: Math.round(rect.width), height: Math.round(rect.height), top: Math.round(rect.top) };
    };
    return { bodyClass: document.body.className, course: describe(document.querySelector("#course")),
      sidebar: describe(document.querySelector("#course .sidebar")),
      unitTen: describe(document.querySelectorAll("#chapterList .chapter")[9]) };
  });
  console.log("Course visibility before scroll:", JSON.stringify(visibilityBefore));
  await page.evaluate(() => document.querySelector("#course").scrollIntoView({ behavior: "instant", block: "start" }));
  await page.evaluate(() => document.querySelectorAll("#chapterList .chapter")[9].scrollIntoView({ behavior: "instant", block: "center" }));
  await page.waitForTimeout(300);
  const unitTenButton = page.locator("#chapterList .chapter").nth(9);
  if (!(await unitTenButton.isVisible())) {
    const visibilityAfter = await page.evaluate(() => {
      const el = document.querySelectorAll("#chapterList .chapter")[9];
      const css = getComputedStyle(el), rect = el.getBoundingClientRect();
      return { bodyClass: document.body.className, display: css.display, visibility: css.visibility,
        width: rect.width, height: rect.height, courseDisplay: getComputedStyle(document.querySelector("#course")).display,
        sidebarDisplay: getComputedStyle(document.querySelector("#course .sidebar")).display };
    });
    throw new Error("Unit 10 navigation remains hidden: " + JSON.stringify(visibilityAfter));
  }
  await unitTenButton.click();
  const unitTitle = await page.locator("#reader h2").first().textContent();
  if (!unitTitle?.includes("消化與營養吸收")) throw new Error("Unit 10 did not open correctly: " + unitTitle);
  if (!(await page.locator("#reader").evaluate(el => el.classList.contains("digestive-reader")))) {
    throw new Error("Digestive reader styling did not activate for Unit 10.");
  }

  const courseCta = page.locator('a[href="#course"]').first();
  await courseCta.scrollIntoViewIfNeeded();
  await courseCta.click();
  if (!page.url().endsWith("#course")) throw new Error("Homepage course CTA did not navigate to the course section.");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(250);
  const mobileWidth = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  if (mobileWidth.document > mobileWidth.viewport + 2) {
    throw new Error("Horizontal overflow at 390px: " + JSON.stringify(mobileWidth));
  }

  if (pageErrors.length) throw new Error("Browser runtime errors: " + pageErrors.join(" | "));
  console.log("Browser smoke test passed: homepage, core sections, 23-unit navigation, Unit 10 digestion, CTA, and 390px layout.");
} finally {
  await browser.close();
}
