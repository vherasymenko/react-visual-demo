import { test } from "@playwright/test";

const states = ["posts.json", "empty.json", "long-titles.json", "many-items.json"];

test("Sequential render of multiple states", async ({ page }) => {
  for (const state of states) {
    const url = `http://localhost:3000/?vt_state_url=http://localhost:3050/${state}`;
    const start = Date.now();

    await page.goto(url);
    await page.waitForSelector(".app");
    const duration = Date.now() - start;

    console.log(`Rendered ${state} in ${duration}ms`);
  }
});

test("Parallel render of multiple states", async ({ browser }) => {
  const results = await Promise.all(
    states.map(async (state) => {
      const page = await browser.newPage();
      const url = `http://localhost:3000/?vt_state_url=http://localhost:3050/${state}`;
      const start = Date.now();

      await page.goto(url);
      await page.waitForSelector(".app");
      const duration = Date.now() - start;

      await page.close();
      return { state, duration };
    })
  );

  console.table(results);
});
