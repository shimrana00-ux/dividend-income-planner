import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Dividend Income Planner | Eleanor Ridge");
  const expected = (100000 * 0.056 * Math.pow(1.03, 10) / 12).toLocaleString(undefined, { maximumFractionDigits: 2 });
  assert.equal(await page.locator("#result").innerText(), expected);

  await page.locator("#a").fill("200000");
  const doubled = (200000 * 0.056 * Math.pow(1.03, 10) / 12).toLocaleString(undefined, { maximumFractionDigits: 2 });
  assert.equal(await page.locator("#result").innerText(), doubled);

  await page.locator("#b").fill("0");
  assert.equal(await page.locator("#result").innerText(), "0");

  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#result").isVisible());
  console.log("Dividend Income Planner smoke test passed: initial projection, capital sensitivity, zero-yield case, and mobile result visibility.");
} finally {
  await browser.close();
}
