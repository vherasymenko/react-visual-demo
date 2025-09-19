import { test, expect } from "@playwright/test";

test("Render time under 1s", async ({ page }) => {
  const stateUrl = "http://localhost:3050/posts.json";
  const start = Date.now();

  await page.goto(`http://localhost:3000/?vt_state_url=${stateUrl}`);
  await page.waitForSelector(".card");

  const duration = Date.now() - start;
  console.log(`⏱ Render took ${duration}ms`);

  expect(duration).toBeLessThan(1000); // SLA
});
