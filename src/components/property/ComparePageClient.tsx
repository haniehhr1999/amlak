"use client";

import { useEffect, useState } from "react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { COMPARE_KEY } from "@/lib/visitor";
import type { Property } from "@prisma/client";
import { DEAL_TYPES, PROPERTY_TYPES } from "@/lib/constants";
import { formatToman, toFaDigits } from "@/lib/utils";

export function ComparePageClient() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem(COMPARE_KEY);
    const ids: string[] = raw ? JSON.parse(raw) : [];
    if (!ids.length) {
      setLoading(false);
      return;
    }
    fetch(`/api/properties?ids=${ids.join(",")}`)
      .then((r) => r.json())
      .then((data: { properties: Property[] }) => {
        setProperties(data.properties);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-muted">در حال بارگذاری...</p>;
  }

  if (!properties.length) {
    return (
      <EmptyState
        title="لیست مقایسه خالی است"
        description="از صفحه هر ملک دکمه مقایسه را بزنید (حداکثر ۳ ملک)."
        actionHref="/properties"
        actionLabel="مشاهده املاک"
      />
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold text-primary">مقایسه ملک</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
      <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full min-w-[640px] text-sm">
          <tbody>
            <Row label="نوع معامله" values={properties.map((p) => DEAL_TYPES[p.dealType as keyof typeof DEAL_TYPES])} />
            <Row label="نوع ملک" values={properties.map((p) => PROPERTY_TYPES[p.propertyType as keyof typeof PROPERTY_TYPES])} />
            <Row label="متراژ" values={properties.map((p) => toFaDigits(p.area))} />
            <Row label="خواب" values={properties.map((p) => toFaDigits(p.rooms))} />
            <Row label="منطقه" values={properties.map((p) => p.district)} />
            <Row label="قیمت" values={properties.map((p) => formatToman(p.price ?? p.rentPrice ?? p.mortgagePrice, true))} />
          </tbody>
        </table>
      </div>
    </>
  );
}

function Row({ label, values }: { label: string; values: (string | undefined)[] }) {
  return (
    <tr className="border-t border-border first:border-t-0">
      <th className="bg-background/50 p-3 text-right font-medium text-muted">{label}</th>
      {values.map((v, i) => (
        <td key={i} className="p-3">
          {v ?? "—"}
        </td>
      ))}
    </tr>
  );
}