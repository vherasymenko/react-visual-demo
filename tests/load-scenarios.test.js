import http from "k6/http";
import { check, sleep } from "k6";

// Different load scenarios
export const options = {
  scenarios: {
    // Baseline load - daily users
    baseline: {
      executor: "constant-vus",
      vus: 10,
      duration: "2m",
      tags: { scenario: "baseline" },
    },

    // Peak load - time of highest traffic
    peak_load: {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "30s", target: 50 },   // acceleration
        { duration: "1m", target: 100 },   // peak
        { duration: "30s", target: 0 },    // decline
      ],
      tags: { scenario: "peak" },
    },

    // Stress test - limits of capabilities
    stress_test: {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "1m", target: 200 },
        { duration: "2m", target: 500 },   // stress
        { duration: "1m", target: 0 },
      ],
      tags: { scenario: "stress" },
    }
  },
  
  thresholds: {
    // General SLAs
    http_req_duration: ["p(95)<2000", "p(99)<5000"],
    http_req_failed: ["rate<0.05"],

    // SLA for baseline scenario (stricter)
    "http_req_duration{scenario:baseline}": ["p(95)<1000"],
    "http_req_failed{scenario:baseline}": ["rate<0.01"],

    // SLA for stress scenario (more lenient)
    "http_req_duration{scenario:stress}": ["p(95)<5000"],
    "http_req_failed{scenario:stress}": ["rate<0.10"],
  },
};

const scenarios = [
  "posts.json",
  "empty.json", 
  "long-titles.json",
  "many-items.json"
];

export default function () {
  // Randomly select a scenario (more realistic)
  const state = scenarios[Math.floor(Math.random() * scenarios.length)];
  const res = http.get(`http://localhost:3000/?vt_state_url=http://localhost:3050/${state}`);

  check(res, {
    "status is 200": (r) => r.status === 200,
    "body has content": (r) => r.body.includes("Posts") || r.body.includes("app"),
    "response time OK": (r) => r.timings.duration < 3000,
  });

  // Realistic pause between requests
  sleep(Math.random() * 3 + 1); // 1-4 seconds
}