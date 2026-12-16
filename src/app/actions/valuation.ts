"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  city: z.string().min(1),
  district: z.string().min(1),
  propertyType: z.string().min(1),
  area: z.coerce.number().positive(),
  rooms: z.coerce.number().optional(),
  yearBuilt: z.coerce.number().optional(),
  notes: z.string().optional(),
});

export async function submitValuation(formData: FormData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    district: formData.get("district"),
    propertyType: formData.get("propertyType"),
    area: formData.get("area"),
    rooms: formData.get("rooms") || undefined,
    yearBuilt: formData.get("yearBuilt") || undefined,
    notes: formData.get("notes") || undefined,
  });
  if (!parsed.success) {
    return { ok: false as const, error: "لطفاً فیلدهای الزامی را پر کنید" };
  }

  await prisma.valuationRequest.create({ data: parsed.data });
  await prisma.lead.create({
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone,
      type: "VALUATION",
      source: "WEBSITE",
      notes: parsed.data.notes,
    },
  });

  return { ok: true as const };
}