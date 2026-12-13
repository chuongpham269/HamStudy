"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS, type NavItem } from "@/components/layout/nav-items";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

function isActive(pathname: string, item: NavItem) {
  return [item.href.split("?")[0], ...(item.match ?? [])].some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
}

export function AppHeader({ userMenu }: { userMenu: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-ml-2 rounded-xl p-2 text-slate-600 hover:bg-slate-100 md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <Link href="/dashboard" aria-label="HamStudy – Trang chủ" className="flex shrink-0 items-center gap-2">
          <Image src="/logo.png" alt="" width={40} height={40} priority className="h-9 w-9 drop-shadow-xs" />
          <Image src="/hamstudy.png" alt="HamStudy" width={132} height={28} priority className="h-6 w-auto sm:h-7" />
        </Link>

        <nav className="ml-8 hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`inline-flex items-center rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                  active
                    ? "bg-brand-50 text-brand-700 ring-1 ring-brand-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                <span>{item.label}</span>
                {active && <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-accent-500" />}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          {userMenu}
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-slate-200 bg-white px-4 py-2 md:hidden">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                isActive(pathname, item)
                  ? "bg-brand-50 text-brand-700 ring-1 ring-brand-200"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span>{item.label}</span>
              {isActive(pathname, item) && <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
