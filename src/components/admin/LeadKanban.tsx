"use client";

import { useTransition } from "react";
import { updateLeadStage } from "@/app/actions/admin";
import { LEAD_STAGES, LEAD_TYPES } from "@/lib/constants";
import type { Lead } from "@prisma/client";

const stageOrder = Object.keys(LEAD_STAGES);

export function LeadKanban({ leads }: { leads: Lead[] }) {
  const [, startTransition] = useTransition();

  const byStage = stageOrder.map((stage) => ({
    stage,
    label: LEAD_STAGES[stage as keyof typeof LEAD_STAGES],
    items: leads.filter((l) => l.stage === stage),
  }));

  const move = (id: string, stage: string) => {
    startTransition(() => {
      void updateLeadStage(id, stage);
    });
  };

  return (
    <div className="flex gap-3 overflow-x-auto pb-4">
      {byStage.map((col) => (
        <div key={col.stage} className="w-64 shrink-0 rounded-xl border border-border bg-surface p-3">
          <h3 className="mb-3 text-sm font-semibold text-primary">
            {col.label}
            <span className="mr-2 text-muted">({col.items.length})</span>
          </h3>
          <div className="space-y-2">
            {col.items.map((lead) => (
              <div key={lead.id} className="rounded-lg border border-border bg-background p-3 text-xs">
                <p className="font-medium">{lead.name}</p>
                <p className="text-muted" dir="ltr">
                  {lead.phone}
                </p>
                <p className="mt-1 text-accent">
                  {LEAD_TYPES[lead.type as keyof typeof LEAD_TYPES]}
                </p>
                <select
                  className="mt-2 w-full rounded border border-border bg-surface px-2 py-1"
                  value={lead.stage}
                  onChange={(e) => move(lead.id, e.target.value)}
                >
                  {stageOrder.map((s) => (
                    <option key={s} value={s}>
                      {LEAD_STAGES[s as keyof typeof LEAD_STAGES]}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

