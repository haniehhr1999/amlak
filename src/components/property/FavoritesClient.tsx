"use client";

import { useEffect, useState } from "react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { getVisitorId } from "@/lib/visitor";
import type { Property } from "@prisma/client";

export function FavoritesClient() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const visitorId = getVisitorId();
    fetch(`/api/favorites?visitorId=${visitorId}`)
      .then((r) => r.json())
      .then(async (data: { propertyIds: string[] }) => {
        if (!data.propertyIds?.length) {
          setLoading(false);
          return;
        }
        const res = await fetch(`/api/properties?ids=${data.propertyIds.join(",")}`);
        const json = await res.json();
        setProperties(json.properties as Property[]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-muted">در حال بارگذاری...</p>;

  if (!properties.length) {
    return (
      <EmptyState
        title="هنوز ملکی ذخیره نکرده‌اید"
        actionHref="/properties"
        actionLabel="جستجوی ملک"
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((p) => (
        <PropertyCard key={p.id} property={p} />
      ))}
    </div>
  );
}