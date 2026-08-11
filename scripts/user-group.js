import http from "k6/http";
import { sleep, check, group } from "k6";
// import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
  stages: [
    { duration: "5s", target: 5 }, // Ramp-up to 20 users over 30 seconds
    { duration: "3s", target: 5 },
    { duration: "5s", target: 0 },
  ],

  thresholds: {
    http_req_duration: ["p(95)<500"], // 95% of requests must complete below 500ms
  },
};

export default function () {
  group("Open Home page", () => {
    const response = http.get("https://test.k6.io");

    check(response, {
      "status is 200": (r) => r.status === 200,
    });
  });

  sleep(1);

  group("Open News page", () => {
    const response = http.get("https://test.k6.io/news.php");
    check(response, {
      "status is 200": (r) => r.status === 200,
    });
  });

  sleep(1);
  group("Open About page", () => {
    const response = http.get("https://test.k6.io/about.php");
    check(response, {
      "status is 200": (r) => r.status === 200,
    });
  });

  sleep(1);
}

// export function handleSummary(data) {
//   return {
//     "report.html": htmlReport(data),
//   };
// }
