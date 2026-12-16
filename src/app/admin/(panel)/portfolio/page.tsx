import { saveMaintenance } from "@/app/actions/admin";
import { MaintenanceActions } from "@/components/admin/MaintenanceActions";
import { Card } from "@/components/ui/Card";
import { prisma } from "@/lib/db";
import { formatToman, toFaDigits } from "@/lib/utils";

export default async function PortfolioPage() {
  const properties = await prisma.property.findMany({
    where: { ownershipSource: "OWNED" },
    include: {
      leases: {
        include: { payments: { orderBy: { dueDate: "desc" }, take: 3 } },
        orderBy: { startDate: "desc" },
      },
      maintenance: { orderBy: { createdAt: "desc" } },
    },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">پرتفوی OWNED</h1>
      <p className="mt-1 text-sm text-muted">املاک تحت مالکیت، اجاره و نگهداری</p>
      <div className="mt-8 space-y-8">
        {properties.map((p) => (
          <Card key={p.id} className="p-6">
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="text-sm text-muted">
              {p.district} · {formatToman(p.price, true)}
            </p>
            <section className="mt-4">
              <h3 className="text-sm font-medium">قراردادهای اجاره</h3>
              {p.leases.length === 0 ? (
                <p className="text-xs text-muted">بدون قرارداد فعال</p>
              ) : (
                <ul className="mt-2 space-y-2 text-sm">
                  {p.leases.map((l) => (
                    <li key={l.id} className="rounded-lg bg-background p-3">
                      <p>{l.tenantName}</p>
                      <p className="text-muted">
                        اجاره ماهانه: {formatToman(l.rentAmount)} · وضعیت: {l.status}
                      </p>
                      {l.payments[0] && (
                        <p className="mt-1 text-xs">
                          آخرین قسط: {l.payments[0].status} — {formatToman(l.payments[0].amount)}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section className="mt-6">
              <h3 className="text-sm font-medium">تیکت نگهداری ({toFaDigits(p.maintenance.length)})</h3>
              <MaintenanceActions tickets={p.maintenance} />
            </section>
            <form action={async (fd) => { await saveMaintenance(fd); }} className="mt-4 grid gap-2 border-t border-border pt-4 sm:grid-cols-2">
              <input type="hidden" name="propertyId" value={p.id} />
              <input
                name="title"
                placeholder="عنوان تیکت"
                className="rounded-lg border border-border px-3 py-2 text-sm"
                required
              />
              <input
                name="description"
                placeholder="شرح"
                className="rounded-lg border border-border px-3 py-2 text-sm sm:col-span-2"
                required
              />
              <select name="priority" className="rounded-lg border border-border px-3 py-2 text-sm">
                <option value="LOW">کم</option>
                <option value="MEDIUM">متوسط</option>
                <option value="HIGH">بالا</option>
                <option value="URGENT">فوری</option>
              </select>
              <button
                type="submit"
                className="rounded-lg bg-primary px-4 py-2 text-sm text-white"
              >
                ثبت تیکت
              </button>
            </form>
          </Card>
        ))}
      </div>
    </div>
  );
}

