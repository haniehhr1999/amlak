import { Suspense } from "react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PropertyFilters } from "@/components/property/PropertyFilters";
import { EmptyState } from "@/components/ui/EmptyState";
import { getProperties, type PropertySearchParams } from "@/lib/property-queries";
import { prisma } from "@/lib/db";
import { toFaDigits } from "@/lib/utils";

export const metadata = { title: "جستجوی ملک" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function PropertiesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const params: PropertySearchParams = {};
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string") (params as Record<string, string>)[k] = v;
  }
  const [properties, cities] = await Promise.all([
    getProperties(params, 48),
    prisma.property.findMany({ select: { city: true }, distinct: ["city"] }),
  ]);
  const cityList = [...new Set(cities.map((c) => c.city))];

  return (
    <div className="container-site py-10">
      <h1 className="text-3xl font-bold text-primary">جستجوی ملک</h1>
      <p className="mt-2 text-muted">{toFaDigits(properties.length)} نتیجه</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr]">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-border/30" />}>
          <PropertyFilters cities={cityList} />
        </Suspense>
        <ActionBlock properties={properties} />
      </div>
    </div>
  );
}

function ActionBlock({
  properties,
}: {
  properties: Awaited<ReturnType<typeof getProperties>>;
}) {
  if (!properties.length) {
    return (
      <EmptyState
        title="ملکی یافت نشد"
        description="فیلترها را تغییر دهید یا همه آگهی‌ها را ببینید."
        actionHref="/properties"
        actionLabel="پاک کردن فیلتر"
      />
    );
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  );
}