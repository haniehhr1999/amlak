import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export const instant = false;

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-background" dir="rtl">
      <AdminSidebar userName={user.name} />
      <main className="min-w-0 flex-1 p-6 lg:p-8">{children}</main>
    </div>
  );
}