"use client";

import { useEffect } from "react";
import type { ActivityKind } from "@/lib/goals";

const INTERVAL_MS = 30_000;

/** Every 30s while the tab is visible, report half a minute of `kind` towards today's goals. */
export function ActivityPing({ kind }: { kind: ActivityKind }) {
  useEffect(() => {
    const t = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      void fetch("/api/activity/ping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind }),
        keepalive: true,
      }).catch(() => {});
    }, INTERVAL_MS);
    return () => clearInterval(t);
  }, [kind]);
  return null;
}
