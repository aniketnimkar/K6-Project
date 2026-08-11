import http from "k6/http";
import { sleep, check, group } from "k6";

const trafficSplit = {
  home: 0.6,
  news: 0.2,
  about: 0.2,
};

export const options = {
  stages: [
    { duration: "5s", target: 5 },
    { duration: "3s", target: 5 },
    { duration: "5s", target: 0 },
  ],

  thresholds: {
    http_req_duration: ["p(95)<500"],
    http_req_failed: ["rate<0.01"],
  },
};

export default function () {
  const random = Math.random();

  if (random < trafficSplit.home) {
    group("Open Home page", () => {
      const response = http.get("https://test.k6.io");

      check(response, {
        "Home status is 200": (r) => r.status === 200,
      });
    });
  } else if (random < trafficSplit.home + trafficSplit.news) {
    group("Open News page", () => {
      const response = http.get("https://test.k6.io/news.php");

      check(response, {
        "News status is 200": (r) => r.status === 200,
      });
    });
  } else {
    group("Open About page", () => {
      const response = http.get("https://test.k6.io/about.php");

      check(response, {
        "About status is 200": (r) => r.status === 200,
      });
    });
  }

  sleep(1);
}
