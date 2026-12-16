"use client";

import { useTransition } from "react";
import { updateViewingStatus } from "@/app/actions/admin";
import { toFaDigits } from "@/lib/utils";

type Viewing = {
  id: string;
  name: string;
  phone: string;
  scheduledAt: Date;
  status: string;
  property: { title: string };
};

const statuses = ["PENDING", "CONFIRMED", "DONE", "CANCELLED"];

export function ViewingsList({ viewings }: { viewings: Viewing[] }) {
  const [, startTransition] = useTransition();

  return (
    <div className="space-y-3">
      {viewings.map((v) => (
        <div key={v.id} className="rounded-xl border border-border bg-surface p-4 text-sm">
          <p className="font-semibold">{v.property.title}</p>
          <p className="mt-1">
            {v.name} · <span dir="ltr">{v.phone}</span>
          </p>
          <p className="mt-1 text-muted">
            {toFaDigits(
              new Date(v.scheduledAt).toLocaleString("fa-IR", {
                dateStyle: "medium",
                timeStyle: "short",
              })
            )}
          </p>
          <select
            className="mt-2 rounded-lg border border-border bg-surface px-2 py-1 text-xs"
            value={v.status}
            onChange={(e) =>
              startTransition(() => updateViewingStatus(v.id, e.target.value))
            }
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}

