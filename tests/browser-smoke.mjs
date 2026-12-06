import { spawn } from "node:child_process";
import process from "node:process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const widths = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920];
const failures = [];
const server = spawn("npm", ["run", "start", "--", "--hostname", "127.0.0.1"], {
  stdio: "ignore",
  env: process.env,
});

function assert(condition, message) {
  if (!condition) failures.push(message);
}

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The production server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("The production server did not become ready within 30 seconds.");
}

async function checkAccessibility(page, label) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
    .analyze();

  const serious = results.violations.filter((item) => item.impact === "serious" || item.impact === "critical");
  const moderate = results.violations.filter((item) => item.impact === "moderate");
  console.log(`Accessibility ${label}: ${results.violations.length} violations (${serious.length} serious/critical, ${moderate.length} moderate)`);

  for (const violation of results.violations) {
    console.log(`  [${violation.impact}] ${violation.id}: ${violation.help} (${violation.nodes.length} elements)`);
    for (const node of violation.nodes) {
      console.log(`    target=${node.target.join(" ")}; ${node.failureSummary?.replace(/\\s+/g, " ").slice(0, 500) ?? ""}`);
    }
  }
  assert(serious.length === 0, `Accessibility ${label}: serious or critical violations: ${serious.map((item) => item.id).join(", ")}.`);
}

async function enterArchive(page) {
  await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 90000 });
  if ([320, 1440].includes(page.viewportSize()?.width ?? 0)) {
    await checkAccessibility(page, "sealed envelope");
  }
  await page.locator('section[aria-label="Sealed letter envelope"] button').last().click();
  await page.locator("#opening-page").waitFor({ state: "visible", timeout: 15000 });
  if ([320, 1440].includes(page.viewportSize()?.width ?? 0)) {
    await checkAccessibility(page, "opening folio");
  }
  await page.getByRole("button", { name: "Turn the page" }).click();
  await page.locator("#bouquet-section").waitFor({ state: "attached", timeout: 15000 });
  await page.locator("#photo-archive").waitFor({ state: "attached" });
}

async function checkGallery(page, width) {
  await page.locator("#photo-archive").scrollIntoViewIfNeeded();
  const initialPrints = await page.locator("#photo-archive .gallery-print").count();
  assert(initialPrints === 12, `At ${width}px: expected 12 curated prints, found ${initialPrints}.`);

  const imageFit = await page.locator("#photo-archive .gallery-print__image img").first().evaluate((image) => getComputedStyle(image).objectFit);
  assert(imageFit === "contain", `At ${width}px: gallery images should use contain, found ${imageFit}.`);

  const portraitFrame = await page.locator("#photo-archive .gallery-print__image").nth(1).boundingBox();
  if (portraitFrame) {
    const ratio = portraitFrame.width / portraitFrame.height;
    assert(ratio > 0.62 && ratio < 0.9, `At ${width}px: portrait frame ratio was ${ratio.toFixed(2)}.`);
  } else {
    assert(false, `At ${width}px: portrait frame did not have a visible bounding box.`);
  }

  const photoButton = page.locator("#photo-archive .gallery-print button").first();
  await photoButton.click();
  await page.locator("#photo-lightbox-dialog").waitFor({ state: "visible" });
  if ([320, 1440].includes(width)) {
    await checkAccessibility(page, `lightbox at ${width}px`);
  }
  const firstTitle = await page.locator("#photo-lightbox-title").innerText();
  await page.getByRole("button", { name: "Next photograph" }).click();
  const secondTitle = await page.locator("#photo-lightbox-title").innerText();
  assert(firstTitle !== secondTitle, `At ${width}px: Next photograph did not change the lightbox item.`);
  await page.keyboard.press("ArrowRight");
  const thirdTitle = await page.locator("#photo-lightbox-title").innerText();
  assert(secondTitle !== thirdTitle, `At ${width}px: ArrowRight did not change the lightbox item.`);
  await page.keyboard.press("Escape");
  await page.locator("#photo-lightbox-dialog").waitFor({ state: "detached", timeout: 5000 }).catch(async () => {
    const visible = await page.locator("#photo-lightbox-dialog").isVisible().catch(() => false);
    assert(!visible, `At ${width}px: Escape did not close the lightbox.`);
  });

  const showAll = page.getByRole("button", { name: /Browse all preserved photographs/ });
  await showAll.click();
  const allPrints = await page.locator("#photo-archive .gallery-print").count();
  assert(allPrints === 25, `At ${width}px: expected 25 archive photos, found ${allPrints}.`);

  const overflow = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  assert(
    overflow.document <= overflow.viewport + 1 && overflow.body <= overflow.viewport + 1,
    `At ${width}px: horizontal overflow detected (${JSON.stringify(overflow)}).`
  );
}

async function main() {
  await mkdir("test-results", { recursive: true });
  await waitForServer();
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });

  try {
    for (const width of widths) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: "reduce",
        deviceScaleFactor: width <= 414 ? 2 : 1,
      });
      const page = await context.newPage();
      await enterArchive(page);

      const bouquetCards = await page.locator("#garden-interlude .bouquet-folio__card").count();
      assert(bouquetCards === 3, `At ${width}px: expected three unique bouquet cards, found ${bouquetCards}.`);

      if ([320, 1440].includes(width)) {
        await checkAccessibility(page, `archive at ${width}px`);
      }

      const reducedMotion = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
      assert(reducedMotion, `At ${width}px: reduced-motion preference was not applied.`);

      await checkGallery(page, width);

      const videos = await page.locator("#moving-memories video").evaluateAll((items) =>
        items.map((video) => ({ autoplay: video.autoplay, paused: video.paused }))
      );
      assert(videos.length === 7, `At ${width}px: expected seven video elements, found ${videos.length}.`);
      assert(videos.every((video) => !video.autoplay && video.paused), `At ${width}px: a video is configured to autoplay or is playing without input.`);

      if (width === 320 || width === 1440) {
        await page.emulateMedia({ media: "screen" });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: `test-results/archive-${width}.png`,
          fullPage: true,
          animations: "disabled",
        });
      }

      if (width === 1440) {
        await page.emulateMedia({ media: "print" });
        const navigationDisplay = await page.locator('nav[aria-label="Archive chapter index"]').evaluate((element) => getComputedStyle(element).display);
        const letterDisplay = await page.locator("#main-letter").evaluate((element) => getComputedStyle(element).display);
        assert(navigationDisplay === "none", `Print view should hide archive navigation, found display=${navigationDisplay}.`);
        assert(letterDisplay !== "none", "Print view should retain the main letter.");
      }

      await context.close();
      console.log(`Responsive and interaction checks completed at ${width}px.`);
    }
  } finally {
    await browser.close();
    server.kill("SIGTERM");
  }

  if (failures.length > 0) {
    console.error("Browser smoke checks failed:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exitCode = 1;
  } else {
    console.log("All responsive, interaction, media, reduced-motion, and print smoke checks passed.");
  }
}

main().catch((error) => {
  console.error(error);
  server.kill("SIGTERM");
  process.exitCode = 1;
});
