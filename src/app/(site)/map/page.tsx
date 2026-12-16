import { MapView } from "@/components/map/MapView";
import { prisma } from "@/lib/db";

export const metadata = { title: "نقشه املاک" };

export default async function MapPage() {
  const properties = await prisma.property.findMany({
    where: { status: "ACTIVE" },
    orderBy: { featured: "desc" },
  });

  return (
    <div className="container-site py-10">
      <h1 className="text-3xl font-bold text-primary">نقشه املاک</h1>
      <p className="mt-2 text-muted">موقعیت ملک‌های فعال روی نقشه تهران</p>
      <div className="mt-8">
        <MapView properties={properties} />
      </div>
    </div>
  );
}