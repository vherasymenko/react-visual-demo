import { test, expect } from "@playwright/test";

test("Real User Experience Monitoring", async ({ page }) => {
  // Emulation of slow connection (3G)
  await page.context().route("**/*", async (route) => {
    await new Promise(resolve => setTimeout(resolve, 100)); // 100ms delay
    route.continue();
  });

  const start = Date.now();
  
  await page.goto("http://localhost:3000/?vt_state_url=http://localhost:3050/posts.json");
  
  // Вимірюємо Core Web Vitals
  const metrics = await page.evaluate(() => {
    return new Promise((resolve) => {
      // First Contentful Paint
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const fcp = entries.find(entry => entry.name === 'first-contentful-paint');
        if (fcp) {
          window.fcpTime = fcp.startTime;
        }
      }).observe({ entryTypes: ['paint'] });

      // Largest Contentful Paint  
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        window.lcpTime = lastEntry.startTime;
      }).observe({ entryTypes: ['largest-contentful-paint'] });

      // Cumulative Layout Shift
      let clsValue = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        }
        window.clsValue = clsValue;
      }).observe({ entryTypes: ['layout-shift'] });

      setTimeout(() => {
        resolve({
          fcp: window.fcpTime || 0,
          lcp: window.lcpTime || 0,
          cls: window.clsValue || 0,
          domComplete: performance.timing.domComplete - performance.timing.navigationStart
        });
      }, 3000);
    });
  });

  console.log('📊 Core Web Vitals:');
  console.log(`  FCP: ${metrics.fcp.toFixed(2)}ms`);
  console.log(`  LCP: ${metrics.lcp.toFixed(2)}ms`);
  console.log(`  CLS: ${metrics.cls.toFixed(3)}`);
  console.log(`  DOM Complete: ${metrics.domComplete}ms`);

  // Google's thresholds for good PC
  expect(metrics.fcp).toBeLessThan(1800);    // FCP < 1.8s
  expect(metrics.lcp).toBeLessThan(2500);    // LCP < 2.5s  
  expect(metrics.cls).toBeLessThan(0.1);     // CLS < 0.1
});