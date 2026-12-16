import { ViewingsList } from "@/components/admin/ViewingsList";
import { prisma } from "@/lib/db";

export default async function AdminViewingsPage() {
  const viewings = await prisma.viewing.findMany({
    orderBy: { scheduledAt: "desc" },
    include: { property: { select: { title: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">بازدیدها</h1>
      <div className="mt-6">
        <ViewingsList viewings={viewings} />
      </div>
    </div>
  );
}

