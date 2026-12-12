export type NavItem = {
  label: string;
  href: string;
  /** Path prefixes that also mark this item active (e.g. pages reached from it). */
  match?: string[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "/dashboard" },
  // The free Kỹ năng catalog is hidden: learning follows the path. Its pages
  // are kept but redirect (next.config.ts).
  { label: "Lộ trình", href: "/path", match: ["/units", "/placement", "/speaking", "/skills"] },
  { label: "Luyện thi", href: "/exams" },
  { label: "Flashcard", href: "/flashcards" },
  { label: "Mục tiêu", href: "/goals" },
];
