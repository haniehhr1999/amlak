import { Card } from "@/components/ui/Card";
import { prisma } from "@/lib/db";
import { formatToman, toFaDigits } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [
    propertiesCount,
    leadsCount,
    viewingsPending,
    owned,
    totalRent,
    activeLeases,
  ] = await Promise.all([
    prisma.property.count({ where: { status: "ACTIVE" } }),
    prisma.lead.count(),
    prisma.viewing.count({ where: { status: "PENDING" } }),
    prisma.property.findMany({
      where: { ownershipSource: "OWNED" },
      include: { leases: { where: { status: "ACTIVE" } } },
    }),
    prisma.lease.aggregate({
      where: { status: "ACTIVE" },
      _sum: { rentAmount: true },
    }),
    prisma.lease.count({ where: { status: "ACTIVE" } }),
  ]);

  const monthlyIncome = totalRent._sum.rentAmount ?? 0;
  const ownedValue = owned.reduce((s, p) => s + (p.price ?? 0), 0);
  const yieldPct =
    ownedValue > 0 ? ((monthlyIncome * 12) / ownedValue) * 100 : 0;

  const stats = [
    { label: "ملک فعال", value: toFaDigits(propertiesCount) },
    { label: "سرنخ", value: toFaDigits(leadsCount) },
    { label: "بازدید در انتظار", value: toFaDigits(viewingsPending) },
    { label: "اجاره ماهانه پرتفوی", value: formatToman(monthlyIncome, true) },
    { label: "قرارداد فعال", value: toFaDigits(activeLeases) },
    {
      label: "بازده ناخالص سالانه (تقریبی)",
      value: `${toFaDigits(yieldPct.toFixed(1))}٪`,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">داشبورد</h1>
      <p className="mt-1 text-sm text-muted">نمای کلی عملیات آملک</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-2 text-2xl font-bold text-primary">{s.value}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-8 p-5">
        <h2 className="font-semibold">املاک تحت مالکیت (OWNED)</h2>
        <p className="mt-1 text-sm text-muted">
          {toFaDigits(owned.length)} واحد · ارزش تقریبی فروش: {formatToman(ownedValue, true)}
        </p>
        <ul className="mt-4 space-y-2 text-sm">
          {owned.map((p) => (
            <li key={p.id} className="flex justify-between border-b border-border/50 pb-2">
              <span>{p.title}</span>
              <span className="text-muted">{p.leases.length ? "اجاره‌ای" : "—"}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

