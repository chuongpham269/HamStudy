import { redirect } from "next/navigation";

// Course management is the only admin section so far.
// Admin pages block on fresh, per-request data.
export const instant = false;

export default function AdminPage() {
  redirect("/admin/courses");
}
