# 🧪 React Visual Demo - Comprehensive Testing Suite

A React application with an extensive testing matrix covering performance, visual regression, memory management, and load testing.

## 📊 Project Overview

This project demonstrates a complete testing strategy for modern React applications, including:
- **Visual regression testing** with snapshots
- **Performance monitoring** with Core Web Vitals
- **Memory leak detection** and heap monitoring
- **Stress testing** under various loads
- **Load testing** with realistic user scenarios

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the application
npm start

# Start visual states server (required for tests)
npm run serve-visual-states

# Run all Jest tests
npm test

# Run all Playwright tests
npx playwright test

# Run k6 load tests
k6 run tests/load.test.js
```

## 🧪 Testing Matrix

### **Jest Tests** (Unit/Component Level)
| Test File | Purpose | What It Tests | SLA | Command |
|-----------|---------|---------------|-----|---------|
| `App.visual.test.js` | Visual Regression | Snapshot testing for UI consistency | - | `npm test App.visual` |
| `memory-leak.test.js` | Memory Management | Heap growth after 20 render cycles | < 10MB growth | `npm run test:gc memory-leak` |
| `profiler.test.js` | Performance Profiling | React component render times | < 2000ms | `npm test profiler` |
| `stress-jest.test.js` | Sequential Stress | 20 sequential component renders | < 2000ms total | `npm test stress-jest` |
| `stress-parallel.test.js` | Parallel Stress | 10 concurrent component renders | < 1000ms total | `npm test stress-parallel` |

### **Playwright Tests** (End-to-End Browser Level)
| Test File | Purpose | What It Tests | SLA | Command |
|-----------|---------|---------------|-----|---------|
| `visual.spec.js` | Visual Regression | Screenshot comparison with baseline | - | `npx playwright test visual.spec.js` |
| `performance.spec.js` | Basic Performance | Page load with posts.json | < 1000ms | `npx playwright test performance.spec.js` |
| `stress.spec.js` | Multi-State Stress | Sequential & parallel state loading | - | `npx playwright test stress.spec.js` |
| `stress-heavy.spec.js` | Heavy Load | Large dataset (many-items.json) | < 5000ms | `npx playwright test stress-heavy.spec.js` |
| `memory-heavy.spec.js` | Memory Under Load | Heap size with heavy data | < 200MB, < 60k nodes | `npx playwright test memory-heavy.spec.js` |
| `resources.spec.js` | Resource Monitoring | Comprehensive browser metrics | < 100MB, < 50k nodes | `npx playwright test resources.spec.js` |
| `user-experience.spec.js` | Core Web Vitals | FCP, LCP, CLS measurements | FCP < 1.8s, LCP < 2.5s | `npx playwright test user-experience.spec.js` |

### **k6 Tests** (HTTP Load Testing)
| Test File | Purpose | Scenarios | SLA | Command |
|-----------|---------|-----------|-----|---------|
| `load.test.js` | Basic Load | 50 users, 30s duration | 95% < 1s, < 1% failures | `k6 run tests/load.test.js` |
| `load-scenarios.test.js` | Advanced Load | Baseline/Peak/Stress scenarios | Various thresholds | `k6 run tests/load-scenarios.test.js` |

## 📈 Performance Thresholds & SLA

### **Render Performance**
- ✅ **Basic rendering**: < 1000ms (performance.spec.js)
- ✅ **Heavy datasets**: < 5000ms (stress-heavy.spec.js)  
- ✅ **Component profiling**: < 2000ms per scenario (profiler.test.js)

### **Memory Management**
- ✅ **Memory leaks**: < 10MB growth after 20 cycles
- ✅ **Heap usage**: < 200MB under heavy load
- ✅ **DOM nodes**: < 60,000 nodes maximum

### **Core Web Vitals**
- ✅ **First Contentful Paint (FCP)**: < 1800ms
- ✅ **Largest Contentful Paint (LCP)**: < 2500ms  
- ✅ **Cumulative Layout Shift (CLS)**: < 0.1

### **Load Testing**
- ✅ **Response time**: 95% of requests < 1000ms
- ✅ **Error rate**: < 1% failures
- ✅ **Concurrent users**: 50+ supported

## 🎯 Test Data Scenarios

The application tests against 4 different data scenarios:

| Scenario | Description | Use Case |
|----------|-------------|----------|
| `empty.json` | No data | Empty state testing |
| `posts.json` | Normal dataset | Typical user experience |
| `long-titles.json` | Long text content | Text overflow/wrapping |
| `many-items.json` | Large dataset | Performance stress testing |

## 🏃‍♂️ Running Specific Test Categories

### Memory & Performance Testing
```bash
# Memory leak detection (requires GC)
npm run test:gc memory-leak

# Component performance profiling
npm test profiler

# Browser memory monitoring
npx playwright test memory-heavy.spec.js resources.spec.js
```

### Visual & Regression Testing
```bash
# Jest snapshots
npm test App.visual

# Playwright visual regression
npx playwright test visual.spec.js

# Update snapshots if needed
npm test -- --updateSnapshot
npx playwright test --update-snapshots
```

### Stress & Load Testing
```bash
# Component stress testing
npm test stress

# Browser stress testing
npx playwright test stress.spec.js stress-heavy.spec.js

# HTTP load testing
k6 run tests/load.test.js
k6 run tests/load-scenarios.test.js
```

## 📊 Understanding Test Results

### **Jest Output**
- **Memory tests**: Look for heap growth measurements in MB
- **Performance tests**: Check render time logs in console
- **Snapshots**: Will fail if UI changes unexpectedly

### **Playwright Reports**
```bash
# View detailed HTML report
npx playwright show-report

# Debug failing tests
npx playwright test --debug
```

### **k6 Results**
- **http_req_duration**: Response time percentiles
- **http_req_failed**: Error rate percentage  
- **vus**: Active virtual users during test

## 🔧 Test Configuration

### **Environment Setup**
1. **Application server**: `http://localhost:3000`
2. **Visual states server**: `http://localhost:3050` 
3. **Node.js**: Requires `--expose-gc` flag for memory tests

### **Browser Configuration** (Playwright)
- **Chromium**: Default browser for all tests
- **Headless**: True for CI/CD
- **Viewport**: 1280x720 default

### **Load Test Configuration** (k6)
- **Base scenario**: 50 users, 30 seconds
- **Peak scenario**: Up to 100 users  
- **Stress scenario**: Up to 500 users

## 🚀 Scaling Insights

Based on current test results:

| User Load | Performance | Memory Usage | Recommended Action |
|-----------|-------------|--------------|-------------------|
| **10-50 users** | < 1s response | < 100MB heap | ✅ Production ready |
| **50-100 users** | < 2s response | < 200MB heap | ⚠️ Monitor closely |
| **100+ users** | > 2s response | > 200MB heap | ❌ Optimization needed |

## 📝 Adding New Tests

### **Jest Test Template**
```javascript
import { render } from "@testing-library/react";
import YourComponent from "../YourComponent";

test("Your test description", () => {
  const start = performance.now();
  render(<YourComponent />);
  const duration = performance.now() - start;
  
  expect(duration).toBeLessThan(1000);
});
```

### **Playwright Test Template**
```javascript
import { test, expect } from "@playwright/test";

test("Your e2e test", async ({ page }) => {
  await page.goto("http://localhost:3000");
  await page.waitForSelector(".your-selector");
  
  expect(await page.screenshot()).toMatchSnapshot();
});
```

## 🤝 Contributing

1. **Add new tests** following existing patterns
2. **Update SLA thresholds** based on requirements
3. **Run full test suite** before committing
4. **Update this README** with new test information

## 📚 Tech Stack

- **React 19.1.1** - UI Framework
- **Jest + Testing Library** - Unit/Component Testing  
- **Playwright** - End-to-End Testing
- **k6** - Load Testing
- **React Profiler** - Performance Monitoring

---

**🎯 Goal**: Ensure excellent user experience through comprehensive testing coverage!