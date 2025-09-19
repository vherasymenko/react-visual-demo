import { test, expect } from "@playwright/test";

test("Collect resource & memory metrics", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const client = await context.newCDPSession(page);

  // Enable Performance domain so metrics populate
  await client.send("Performance.enable");

  await page.goto("http://localhost:3000/?vt_state_url=http://localhost:3050/many-items.json");
  await page.waitForSelector(".card");

  // Get metrics
  const { metrics } = await client.send("Performance.getMetrics");
  const metricsMap = {};
  for (const { name, value } of metrics) {
    metricsMap[name] = value;
  }

  // Log all metrics
  console.log("📊 Metrics:", metricsMap);

  // Memory checks
  const usedMB = metricsMap.JSHeapUsedSize / 1024 / 1024;
  const totalMB = metricsMap.JSHeapTotalSize / 1024 / 1024;
  console.log(`💾 Heap: ${usedMB.toFixed(2)} MB / ${totalMB.toFixed(2)} MB`);

  // DOM checks
  const nodes = metricsMap.Nodes;
  const docs = metricsMap.Documents;
  const listeners = metricsMap.JSEventListeners;
  console.log(`📐 DOM: ${nodes} nodes, ${docs} docs, ${listeners} listeners`);

  // Assertions (tune thresholds for your project)
  expect(usedMB).toBeLessThan(100);        // JS heap < 100 MB
  expect(nodes).toBeLessThan(50000);       // Nodes < 50k
  expect(listeners).toBeLessThan(20000);   // Event listeners < 20k

  await context.close();
});
