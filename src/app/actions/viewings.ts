"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  scheduledAt: z.string().min(1),
  notes: z.string().optional(),
  propertyId: z.string().min(1),
});

export async function scheduleViewing(formData: FormData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    scheduledAt: formData.get("scheduledAt"),
    notes: formData.get("notes") || undefined,
    propertyId: formData.get("propertyId"),
  });
  if (!parsed.success) {
    return { ok: false as const, error: "اطلاعات را کامل کنید" };
  }
  const at = new Date(parsed.data.scheduledAt);
  if (Number.isNaN(at.getTime())) {
    return { ok: false as const, error: "تاریخ نامعتبر است" };
  }

  const lead = await prisma.lead.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      type: "BUYER",
      stage: "VISITING",
      source: "WEBSITE",
      propertyId: parsed.data.propertyId,
    },
  });

  await prisma.viewing.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      scheduledAt: at,
      notes: parsed.data.notes,
      propertyId: parsed.data.propertyId,
      leadId: lead.id,
    },
  });

  return { ok: true as const };
}