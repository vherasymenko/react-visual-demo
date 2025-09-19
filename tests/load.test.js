import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 500,           // concurrent users
  duration: "15s",   // test duration
  thresholds: {
    http_req_duration: ["p(95)<1000"], // 95% of requests < 1s
    http_req_failed: ["rate<0.01"],    // <1% failures
  },
};

export default function () {
  const res = http.get("http://localhost:3000/?vt_state_url=http://localhost:3050/many-items.json");

  check(res, {
    "status is 200": (r) => r.status === 200,
    "body has app": (r) => r.body.includes("root"),
  });

  sleep(1); // pause between iterations
}
