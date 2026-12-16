import Image from "next/image";
import { notFound } from "next/navigation";
import { PropertyCard } from "@/components/property/PropertyCard";
import { prisma } from "@/lib/db";
import { formatToman, parseJsonArray, toFaDigits } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const n = await prisma.neighborhood.findUnique({ where: { slug } });
  return { title: n?.name ?? "محله" };
}

export default async function NeighborhoodDetailPage({ params }: Props) {
  const { slug } = await params;
  const neighborhood = await prisma.neighborhood.findUnique({ where: { slug } });
  if (!neighborhood) notFound();

  const properties = await prisma.property.findMany({
    where: { neighborhoodId: neighborhood.id, status: "ACTIVE" },
    take: 6,
  });

  const highlights = parseJsonArray<string>(neighborhood.highlights);

  return (
    <div className="container-site py-10">
      {neighborhood.coverImage && (
        <div className="relative mb-8 h-56 overflow-hidden rounded-2xl md:h-72">
          <Image
            src={neighborhood.coverImage}
            alt={neighborhood.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}
      <h1 className="text-3xl font-bold text-primary">{neighborhood.name}</h1>
      {neighborhood.avgPrice && (
        <p className="mt-2 text-muted">
          میانگین قیمت هر متر: {formatToman(neighborhood.avgPrice)}
        </p>
      )}
      <p className="mt-6 max-w-3xl leading-relaxed text-muted">{neighborhood.description}</p>
      {highlights.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {highlights.map((h) => (
            <li key={h} className="rounded-full bg-primary/10 px-3 py-1 text-sm">
              {h}
            </li>
          ))}
        </ul>
      )}
      <section className="mt-12">
        <h2 className="text-xl font-bold">املاک این محله</h2>
        <p className="mt-1 text-sm text-muted">{toFaDigits(properties.length)} ملک فعال</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>
    </div>
  );
}