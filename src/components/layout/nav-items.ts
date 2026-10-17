export type NavItem = { label: string; href: string };

// Sections without a page yet point at the shared "coming soon" page.
const comingSoon = (label: string) => `/coming-soon?f=${encodeURIComponent(label)}`;

export const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "/dashboard" },
  { label: "Khóa học", href: comingSoon("Khóa học") },
  { label: "Flashcard", href: comingSoon("Flashcard") },
  { label: "Luyện thi", href: comingSoon("Luyện thi") },
  { label: "Luyện nói", href: comingSoon("Luyện nói") },
];
