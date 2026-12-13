"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, type Theme } from "@/components/theme/theme";

// The <html> class (set by the init script) is the source of truth.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");
const getServerTheme = (): Theme | null => null;

export function ThemeToggle({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, getServerTheme);
  const dark = theme === "dark";

  function toggle() {
    const next: Theme = dark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // storage blocked (private mode): the choice lasts for this page only
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
      title={dark ? "Giao diện sáng" : "Giao diện tối"}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ring-1 transition ${
        onDark
          ? "text-slate-300 ring-white/15 hover:bg-white/10 hover:text-white"
          : "text-slate-500 ring-slate-200 hover:bg-slate-100 hover:text-slate-700"
      } ${className}`}
    >
      {/* Render nothing theme-specific until mounted, so server and client HTML match. */}
      {theme === null ? (
        <span className="h-[18px] w-[18px]" />
      ) : dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}
