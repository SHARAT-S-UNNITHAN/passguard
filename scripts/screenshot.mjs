/**
 * Captures the README screenshots from a running PassGuard instance.
 *
 *   npm run build && npm start          # in one terminal
 *   npm run shots                       # in another
 *
 * Uses the locally installed Microsoft Edge or Google Chrome, so no browser
 * download is required.
 */
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const OUT_DIR = "docs/screenshots";

async function waitForServer(url) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Not up yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server at ${url} did not become ready in time.`);
}

async function launchBrowser() {
  for (const channel of ["msedge", "chrome"]) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Try the next installed browser.
    }
  }
  throw new Error("Could not launch Edge or Chrome. Install one of them.");
}

async function settleBreachCheck(page) {
  try {
    await page.waitForFunction(
      () => {
        const text = document.body.innerText;
        return (
          text.includes("No match in known breaches") ||
          text.includes("Seen in") ||
          text.includes("Breach service unavailable")
        );
      },
      { timeout: 15_000 },
    );
  } catch {
    // Screenshot whatever state we are in rather than failing the run.
  }
  // Let the meter and ring transitions finish.
  await page.waitForTimeout(1_000);
}

async function capture({ label, password, file }) {
  const browser = await launchBrowser();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });

  await page.goto(`${BASE_URL}/#checker`, { waitUntil: "load" });
  await page.waitForTimeout(800);

  if (password) {
    await page.fill("#password", password);
    await settleBreachCheck(page);
  }

  await page.locator("#checker").screenshot({
    path: `${OUT_DIR}/${file}`,
    animations: "disabled",
  });

  console.log(`Captured ${label} -> ${OUT_DIR}/${file}`);
  await browser.close();
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  await waitForServer(BASE_URL);

  // 1. Hero / above-the-fold.
  {
    const browser = await launchBrowser();
    const page = await browser.newPage({
      viewport: { width: 1440, height: 980 },
      deviceScaleFactor: 1.5,
    });
    await page.goto(BASE_URL, { waitUntil: "load" });
    await page.waitForTimeout(1_000);
    await page.screenshot({
      path: `${OUT_DIR}/hero.png`,
      animations: "disabled",
    });
    console.log(`Captured hero -> ${OUT_DIR}/hero.png`);
    await browser.close();
  }

  // 2. Checker with a strong, unique password.
  await capture({
    label: "strong checker",
    password: "T7#qL9!vR2@zX5$m",
    file: "checker-strong.png",
  });

  // 3. Checker with a leaked password.
  await capture({
    label: "breached checker",
    password: "password123",
    file: "checker-breached.png",
  });

  // 4. Full page.
  {
    const browser = await launchBrowser();
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    await page.goto(BASE_URL, { waitUntil: "load" });
    await page.fill("#password", "T7#qL9!vR2@zX5$m");
    await settleBreachCheck(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: `${OUT_DIR}/full-page.png`,
      fullPage: true,
      animations: "disabled",
    });
    console.log(`Captured full page -> ${OUT_DIR}/full-page.png`);
    await browser.close();
  }

  // 5. About section.
  {
    const browser = await launchBrowser();
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor: 1.5,
    });
    await page.goto(`${BASE_URL}/#about`, { waitUntil: "load" });
    await page.waitForTimeout(1_200);
    await page.locator("#about").screenshot({
      path: `${OUT_DIR}/about.png`,
      animations: "disabled",
    });
    console.log(`Captured about -> ${OUT_DIR}/about.png`);
    await browser.close();
  }

  // 6. Mobile layout.
  {
    const browser = await launchBrowser();
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.goto(BASE_URL, { waitUntil: "load" });
    await page.waitForTimeout(800);
    await page.screenshot({
      path: `${OUT_DIR}/mobile.png`,
      animations: "disabled",
    });
    console.log(`Captured mobile -> ${OUT_DIR}/mobile.png`);
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
