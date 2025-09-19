import { test, expect } from "@playwright/test";

test("Render many-items.json and measure render time", async ({ page }) => {
  const stateUrl = "http://localhost:3050/many-items.json";
  const start = Date.now();

  await page.goto(`http://localhost:3000/?vt_state_url=${stateUrl}`);
  await page.waitForSelector(".card");

  const duration = Date.now() - start;
  console.log(`🔥 Heavy render took ${duration}ms`);

  expect(duration).toBeLessThan(5000); // SLA: <5s for huge state
});
