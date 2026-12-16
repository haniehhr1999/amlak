"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { getVisitorId } from "@/lib/visitor";
import { cn } from "@/lib/utils";

export function FavoriteButton({ propertyId }: { propertyId: string }) {
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const vid = getVisitorId();
    if (!vid) return;
    fetch(`/api/favorites?visitorId=${vid}`)
      .then((r) => r.json())
      .then((data: { propertyIds?: string[] }) => {
        setActive(data.propertyIds?.includes(propertyId) ?? false);
      })
      .catch(() => {});
  }, [propertyId]);

  const toggle = async () => {
    const visitorId = getVisitorId();
    setLoading(true);
    try {
      if (active) {
        await fetch(`/api/favorites?visitorId=${visitorId}&propertyId=${propertyId}`, {
          method: "DELETE",
        });
        setActive(false);
      } else {
        await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ visitorId, propertyId }),
        });
        setActive(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition",
        active
          ? "border-accent bg-accent/10 text-accent"
          : "border-border bg-surface hover:border-primary"
      )}
    >
      <Heart className={cn("h-4 w-4", active && "fill-current")} />
      {active ? "ذخیره شده" : "علاقه‌مندی"}
    </button>
  );
}