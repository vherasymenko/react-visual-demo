import { test, expect } from "@playwright/test";
import path from "path";
import { fileURLToPath } from "url";

test("Render page from state.json", async ({ page }) => {
  // Local file with state.json
  const stateFile = path.resolve("visual-states/posts.json");
  const stateUrl = "http://localhost:3050/posts.json"; 

  await page.goto(`http://localhost:3000?vt_state_url=${stateUrl}`);
  await page.waitForSelector(".card");

  expect(await page.screenshot()).toMatchSnapshot("posts-from-state.png");
});
