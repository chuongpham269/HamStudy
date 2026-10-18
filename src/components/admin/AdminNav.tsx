"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Tổng quan" },
  { href: "/admin/users", label: "Tài khoản" },
  { href: "/admin/courses", label: "Khóa học & bài học" },
  { href: "/admin/exams", label: "Đề thi" },
  { href: "/admin/bundles", label: "Bộ đề 4 kỹ năng" },
  { href: "/admin/writing", label: "Đề Viết" },
  { href: "/admin/scoring", label: "Bảng quy đổi điểm" },
  { href: "/admin/words", label: "Duyệt từ vựng" },
];

export function AdminNav() {
  const pathname = usePathname();
  const active = (href: string) =>
    pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`)) || (href === "/admin/courses" && pathname.startsWith("/admin/lessons"));

  return (
    <nav aria-label="Quản trị" className="flex gap-1 overflow-x-auto md:flex-col">
      {ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active(item.href) ? "page" : undefined}
          className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${
            active(item.href) ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"
          }`}
        >
          {item.label}
        </Link>
      ))}
      <Link
        href="/dashboard"
        className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white md:mt-4"
      >
        ← Về trang học viên
      </Link>
    </nav>
  );
}
