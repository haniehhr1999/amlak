import { LeadKanban } from "@/components/admin/LeadKanban";
import { prisma } from "@/lib/db";

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">قیف سرنخ‌ها</h1>
      <div className="mt-8">
        <LeadKanban leads={leads} />
      </div>
    </div>
  );
}

