import type { PathLevel } from "@/lib/path";

// One calm colour per CEFR level (full class names so Tailwind keeps them).
export const LEVEL_THEME: Record<
  PathLevel,
  { name: string; chip: string; bar: string; soft: string; ring: string; text: string }
> = {
  A1: { name: "Khởi đầu", chip: "bg-emerald-100 text-emerald-700", bar: "bg-emerald-400", soft: "bg-emerald-50", ring: "ring-emerald-300", text: "text-emerald-700" },
  A2: { name: "Sơ cấp", chip: "bg-teal-100 text-teal-700", bar: "bg-teal-400", soft: "bg-teal-50", ring: "ring-teal-300", text: "text-teal-700" },
  B1: { name: "Trung cấp", chip: "bg-sky-100 text-sky-700", bar: "bg-sky-400", soft: "bg-sky-50", ring: "ring-sky-300", text: "text-sky-700" },
  B2: { name: "Trung cao cấp", chip: "bg-indigo-100 text-indigo-700", bar: "bg-indigo-400", soft: "bg-indigo-50", ring: "ring-indigo-300", text: "text-indigo-700" },
  C1: { name: "Cao cấp", chip: "bg-violet-100 text-violet-700", bar: "bg-violet-400", soft: "bg-violet-50", ring: "ring-violet-300", text: "text-violet-700" },
  C2: { name: "Thành thạo", chip: "bg-rose-100 text-rose-700", bar: "bg-rose-400", soft: "bg-rose-50", ring: "ring-rose-300", text: "text-rose-700" },
};
