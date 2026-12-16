"use client";

import { useTransition } from "react";
import { updateMaintenanceStatus } from "@/app/actions/admin";

type Ticket = { id: string; title: string; status: string; priority: string };

const statuses = ["OPEN", "IN_PROGRESS", "DONE", "CANCELLED"];

export function MaintenanceActions({ tickets }: { tickets: Ticket[] }) {
  const [, startTransition] = useTransition();

  if (!tickets.length) return <p className="mt-2 text-xs text-muted">بدون تیکت</p>;

  return (
    <ul className="mt-2 space-y-2 text-sm">
      {tickets.map((t) => (
        <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-background p-2">
          <span>
            {t.title}{" "}
            <span className="text-xs text-muted">({t.priority})</span>
          </span>
          <select
            className="rounded border border-border px-2 py-1 text-xs"
            value={t.status}
            onChange={(e) =>
              startTransition(() => updateMaintenanceStatus(t.id, e.target.value))
            }
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </li>
      ))}
    </ul>
  );
}