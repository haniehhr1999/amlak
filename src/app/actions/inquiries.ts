"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";

const schema = z.object({
  name: z.string().min(2, "نام را وارد کنید"),
  phone: z.string().min(10, "شماره موبایل معتبر نیست"),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().min(5, "پیام کوتاه است"),
  type: z.string().default("INFO"),
  propertyId: z.string().optional(),
});

export async function createInquiry(formData: FormData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email") || undefined,
    message: formData.get("message"),
    type: formData.get("type") || "INFO",
    propertyId: (formData.get("propertyId") as string) || undefined,
  });
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.issues[0]?.message };
  }
  const data = parsed.data;
  const propertyId = data.propertyId?.trim() || undefined;

  const lead = await prisma.lead.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      type: "BUYER",
      source: "WEBSITE",
      notes: data.message,
      propertyId,
    },
  });

  await prisma.inquiry.create({
    data: {
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      message: data.message,
      type: data.type,
      propertyId,
      leadId: lead.id,
    },
  });

  return { ok: true as const };
}