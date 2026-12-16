import { InquiriesList } from "@/components/admin/InquiriesList";
import { prisma } from "@/lib/db";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { property: { select: { title: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">پیام‌ها</h1>
      <div className="mt-6">
        <InquiriesList inquiries={inquiries} />
      </div>
    </div>
  );
}

