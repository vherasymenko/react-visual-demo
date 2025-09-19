import { test, expect } from "@playwright/test";

test("Measure heap size after loading many-items.json", async ({ page }) => {
  const client = await page.context().newCDPSession(page);
  await client.send("Performance.enable");

  await page.goto("http://localhost:3000/?vt_state_url=http://localhost:3050/many-items.json");
  await page.waitForSelector(".card");

  const { metrics } = await client.send("Performance.getMetrics");
  const metricsMap = {};
  for (const { name, value } of metrics) metricsMap[name] = value;

  const usedMB = metricsMap.JSHeapUsedSize / 1024 / 1024;
  const nodes = metricsMap.Nodes;

  console.log(`💾 Heap used: ${usedMB.toFixed(2)} MB`);
  console.log(`📐 DOM nodes: ${nodes}`);

  expect(usedMB).toBeLessThan(200); // <200 MB
  expect(nodes).toBeLessThan(60000); // <60k nodes
});
