// Client side of the short-lived access token. When an API call comes back
// 401 the session is refreshed once and the call is sent again, so a learner
// who stays on a page longer than the token's life can still submit.

const REFRESH_URL = "/api/auth/refresh";
/** Time for another tab's refresh response to store its cookies. */
const RACE_DELAY_MS = 800;

type Fetch = typeof fetch;

function needsSession(input: RequestInfo | URL, origin: string) {
  const url = new URL(input instanceof Request ? input.url : String(input), origin);
  return url.origin === origin && url.pathname.startsWith("/api/") && !url.pathname.startsWith("/api/auth/");
}

/** Wrap fetch so same-origin API calls survive an expired access token. */
export function withSessionRefresh(base: Fetch, origin: string, raceDelayMs = RACE_DELAY_MS): Fetch {
  let refreshing: Promise<boolean> | null = null;

  // Calls failing together share one refresh: the refresh token is single-use.
  const refresh = () =>
    (refreshing ??= base(REFRESH_URL, { method: "POST" })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshing = null;
      }));

  return async (input, init) => {
    if (!needsSession(input, origin)) return base(input, init);
    // A Request's body can be read once, so every attempt sends a copy.
    const send = () => base(input instanceof Request ? input.clone() : input, init);

    const first = await send();
    if (first.status !== 401 || !(await refresh())) return first;
    const second = await send();
    if (second.status !== 401) return second;
    await new Promise((resolve) => setTimeout(resolve, raceDelayMs));
    return send();
  };
}
