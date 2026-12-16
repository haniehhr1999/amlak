"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Property } from "@prisma/client";
import { formatToman } from "@/lib/utils";

const MapInner = dynamic(() => import("./MapInner"), { ssr: false, loading: () => (
  <div className="flex h-[480px] items-center justify-center rounded-2xl bg-primary/5 text-muted">
    در حال بارگذاری نقشه...
  </div>
) });

export function MapView({ properties }: { properties: Property[] }) {
  const mappable = properties.filter((p) => p.lat != null && p.lng != null);
  const [activeId, setActiveId] = useState(mappable[0]?.id ?? "");

  useEffect(() => {
    if (!activeId && mappable[0]) setActiveId(mappable[0].id);
  }, [activeId, mappable]);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <MapInner properties={mappable} activeId={activeId} onSelect={setActiveId} />
      <aside className="max-h-[520px] space-y-2 overflow-y-auto rounded-2xl border border-border bg-surface p-3">
        {mappable.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveId(p.id)}
            className={`w-full rounded-xl border p-3 text-right text-sm transition ${
              activeId === p.id ? "border-accent bg-accent/5" : "border-border hover:border-primary/40"
            }`}
          >
            <p className="font-semibold line-clamp-1">{p.title}</p>
            <p className="mt-1 text-xs text-muted">
              {p.city}، {p.district}
            </p>
            <p className="mt-1 text-xs font-medium text-primary">
              {p.dealType === "SALE"
                ? formatToman(p.price, true)
                : formatToman(p.rentPrice ?? p.mortgagePrice, true)}
            </p>
          </button>
        ))}
        {mappable.length === 0 && (
          <p className="p-4 text-sm text-muted">ملکی با موقعیت روی نقشه یافت نشد.</p>
        )}
      </aside>
    </div>
  );
}