import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";

const links = [
  { href: "/admin", label: "داشبورد" },
  { href: "/admin/properties", label: "املاک" },
  { href: "/admin/leads", label: "سرنخ‌ها" },
  { href: "/admin/inquiries", label: "پیام‌ها" },
  { href: "/admin/viewings", label: "بازدیدها" },
  { href: "/admin/portfolio", label: "پرتفوی" },
  { href: "/admin/articles", label: "مقالات" },
];

export function AdminSidebar({ userName }: { userName: string }) {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-l border-border bg-surface">
      <div className="border-b border-border p-5">
        <Link href="/admin" className="text-lg font-bold text-primary">
          پنل آملک
        </Link>
        <p className="mt-1 text-xs text-muted">{userName}</p>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-primary/10 hover:text-primary"
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/"
          className="block rounded-lg px-3 py-2 text-sm text-muted hover:text-primary"
        >
          بازگشت به سایت
        </Link>
      </nav>
      <form action={logoutAction} className="border-t border-border p-3">
        <button
          type="submit"
          className="w-full rounded-lg px-3 py-2 text-sm text-danger hover:bg-danger/10"
        >
          خروج
        </button>
      </form>
    </aside>
  );
}