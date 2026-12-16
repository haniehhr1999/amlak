"use client";

import { GitCompare } from "lucide-react";
import { useState } from "react";
import { getCompareIds, toggleCompare } from "@/lib/visitor";
import { cn } from "@/lib/utils";

export function CompareToggle({ propertyId }: { propertyId: string }) {
  const [inList, setInList] = useState(() =>
    typeof window !== "undefined" ? getCompareIds().includes(propertyId) : false
  );

  const toggle = () => {
    const next = toggleCompare(propertyId);
    setInList(next.includes(propertyId));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition",
        inList ? "border-primary bg-primary/10 text-primary" : "border-border bg-surface"
      )}
    >
      <GitCompare className="h-4 w-4" />
      مقایسه
    </button>
  );
}