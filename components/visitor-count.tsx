"use client";

import { useEffect, useState } from "react";

const formatCount = new Intl.NumberFormat("en-US");

export function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/visits", {
          signal: controller.signal,
          credentials: "omit",
        });
        if (!response.ok) return;
        const data = await response.json() as { visitorsToday?: number };
        const visitorsToday = data.visitorsToday;
        if (!controller.signal.aborted && typeof visitorsToday === "number" && Number.isSafeInteger(visitorsToday) && visitorsToday >= 0) {
          setCount(visitorsToday);
        }
      } catch {
        // Keep the most recent count if a refresh is interrupted.
      }
    }

    void refresh();
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return count === null ? null : (
    <span className="footer-visitor-count" title="Daily estimate based on Eastern time">
      Estimated visitors today · {formatCount.format(count)}
    </span>
  );
}
