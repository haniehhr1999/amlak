import Link from "next/link";
import { deleteProperty } from "@/app/actions/admin";

async function deletePropertyForm(formData: FormData) {
  "use server";
  const id = formData.get("id");
  if (typeof id === "string") await deleteProperty(id);
}
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { prisma } from "@/lib/db";
import { DEAL_TYPES, PROPERTY_STATUS } from "@/lib/constants";
import { formatToman } from "@/lib/utils";

export default async function AdminPropertiesPage() {
  const properties = await prisma.property.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-primary">املاک</h1>
        <Button href="/admin/properties/new">ملک جدید</Button>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full min-w-[800px] text-sm">
          <thead className="bg-background/80 text-muted">
            <tr>
              <th className="p-3 text-right">عنوان</th>
              <th className="p-3 text-right">نوع</th>
              <th className="p-3 text-right">وضعیت</th>
              <th className="p-3 text-right">قیمت</th>
              <th className="p-3 text-right">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-3">
                  <Link href={`/admin/properties/${p.id}/edit`} className="font-medium hover:text-primary">
                    {p.title}
                  </Link>
                  <p className="text-xs text-muted" dir="ltr">
                    {p.code}
                  </p>
                </td>
                <td className="p-3">
                  <Badge tone="accent">
                    {DEAL_TYPES[p.dealType as keyof typeof DEAL_TYPES]}
                  </Badge>
                </td>
                <td className="p-3">
                  {PROPERTY_STATUS[p.status as keyof typeof PROPERTY_STATUS]}
                </td>
                <td className="p-3">{formatToman(p.price ?? p.rentPrice, true)}</td>
                <td className="p-3">
                  <form action={deletePropertyForm}>
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="text-xs text-danger hover:underline">
                      حذف
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

