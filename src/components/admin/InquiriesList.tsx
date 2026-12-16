"use client";

import { useTransition } from "react";
import { updateInquiryStatus } from "@/app/actions/admin";

type Inquiry = {
  id: string;
  name: string;
  phone: string;
  message: string;
  status: string;
  property: { title: string } | null;
};

const statuses = ["NEW", "READ", "REPLIED", "CLOSED"];

export function InquiriesList({ inquiries }: { inquiries: Inquiry[] }) {
  const [, startTransition] = useTransition();

  return (
    <div className="space-y-4">
      {inquiries.map((inq) => (
        <article key={inq.id} className="rounded-xl border border-border bg-surface p-4">
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <p className="font-semibold">{inq.name}</p>
              <p className="text-sm text-muted" dir="ltr">
                {inq.phone}
              </p>
            </div>
            <select
              className="rounded-lg border border-border bg-surface px-2 py-1 text-sm"
              value={inq.status}
              onChange={(e) =>
                startTransition(() => updateInquiryStatus(inq.id, e.target.value))
              }
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-3 text-sm">{inq.message}</p>
          {inq.property && (
            <p className="mt-2 text-xs text-accent">ملک: {inq.property.title}</p>
          )}
        </article>
      ))}
    </div>
  );
}