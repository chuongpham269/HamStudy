import { describe, expect, it, vi } from "vitest";
import { withSessionRefresh } from "./session-fetch";

const ORIGIN = "https://app.test";

/** A server whose access token is expired until a refresh succeeds. */
function server({ canRefresh = true, lateCookies = 0 } = {}) {
  let valid = false;
  let late = lateCookies;
  const calls: string[] = [];
  const base = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input instanceof Request ? input.url : input);
    calls.push(url);
    if (url === "/api/auth/refresh") {
      await Promise.resolve();
      valid = canRefresh;
      return new Response(null, { status: canRefresh ? 200 : 401 });
    }
    if (valid && late > 0) {
      late--;
      return new Response(null, { status: 401 });
    }
    return new Response(valid ? String(init?.body ?? "") : null, { status: valid ? 200 : 401 });
  });
  return { calls, fetch: withSessionRefresh(base as typeof fetch, ORIGIN, 0) };
}

const refreshes = (calls: string[]) => calls.filter((c) => c === "/api/auth/refresh").length;

describe("withSessionRefresh", () => {
  it("refreshes once and resends the same body", async () => {
    const s = server();
    const res = await s.fetch("/api/path/quiz/submit", { method: "POST", body: "answers" });
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("answers");
    expect(s.calls).toEqual(["/api/path/quiz/submit", "/api/auth/refresh", "/api/path/quiz/submit"]);
  });

  it("shares one refresh between parallel calls", async () => {
    const s = server();
    const all = await Promise.all(["/api/a", "/api/b", "/api/c"].map((u) => s.fetch(u)));
    expect(all.every((r) => r.status === 200)).toBe(true);
    expect(refreshes(s.calls)).toBe(1);
  });

  it("tries again when another tab's cookies arrive late", async () => {
    expect((await server({ lateCookies: 1 }).fetch("/api/a")).status).toBe(200);
  });

  it("returns the 401 when the session is really over", async () => {
    const s = server({ canRefresh: false });
    expect((await s.fetch("/api/a")).status).toBe(401);
    expect(s.calls).toEqual(["/api/a", "/api/auth/refresh"]);
  });

  it("leaves auth routes and other sites alone", async () => {
    const s = server();
    await s.fetch("/api/auth/login");
    await s.fetch("https://storage.test/api/upload");
    expect(refreshes(s.calls)).toBe(0);
  });
});
