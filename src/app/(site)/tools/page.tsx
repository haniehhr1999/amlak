import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Calculator, Percent } from "lucide-react";

export const metadata = { title: "ابزارها" };

const tools = [
  {
    href: "/tools/rahn-ejare",
    title: "ماشین‌حساب رهن و اجاره",
    desc: "تبدیل تغییرات رهن به اجاره ماهانه با نرخ عرف بازار",
    icon: Calculator,
  },
  {
    href: "/tools/commission",
    title: "کمیسیون معامله",
    desc: "برآورد سهم مشاور املاک در فروش و اجاره",
    icon: Percent,
  },
];

export default function ToolsPage() {
  return (
    <div className="container-site py-10">
      <h1 className="text-3xl font-bold text-primary">ابزارهای محاسباتی</h1>
      <p className="mt-2 text-muted">کاربردی برای مذاکره و تصمیم‌گیری سریع‌تر</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {tools.map((t) => (
          <Link key={t.href} href={t.href}>
            <Card className="flex h-full gap-4 p-6 transition hover:border-primary/40">
              <t.icon className="h-10 w-10 shrink-0 text-accent" />
              <div>
                <h2 className="text-lg font-semibold">{t.title}</h2>
                <p className="mt-2 text-sm text-muted">{t.desc}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

