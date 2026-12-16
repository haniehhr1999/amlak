import { notFound } from "next/navigation";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { prisma } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

export default async function EditPropertyPage({ params }: Props) {
  const { id } = await params;
  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">ویرایش ملک</h1>
      <div className="mt-8">
        <PropertyForm property={property} />
      </div>
    </div>
  );
}