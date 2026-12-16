"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { propertyCode, slugify } from "@/lib/utils";

export async function updateLeadStage(leadId: string, stage: string) {
  await requireAdmin();
  await prisma.lead.update({ where: { id: leadId }, data: { stage } });
  await prisma.leadActivity.create({
    data: { leadId, type: "STATUS", content: `مرحله به ${stage} تغییر کرد` },
  });
  revalidatePath("/admin/leads");
}

export async function updateInquiryStatus(id: string, status: string) {
  await requireAdmin();
  await prisma.inquiry.update({ where: { id }, data: { status } });
  revalidatePath("/admin/inquiries");
}

export async function updateViewingStatus(id: string, status: string) {
  await requireAdmin();
  await prisma.viewing.update({ where: { id }, data: { status } });
  revalidatePath("/admin/viewings");
}

type PropertyForm = {
  id?: string;
  title: string;
  slug?: string;
  description: string;
  dealType: string;
  propertyType: string;
  status: string;
  ownershipSource: string;
  price?: string;
  rentPrice?: string;
  mortgagePrice?: string;
  area: string;
  rooms: string;
  city: string;
  district: string;
  coverImage: string;
  featured?: string;
};

export async function saveProperty(formData: FormData) {
  await requireAdmin();
  const raw: PropertyForm = {
    id: (formData.get("id") as string) || undefined,
    title: String(formData.get("title")),
    slug: (formData.get("slug") as string) || undefined,
    description: String(formData.get("description")),
    dealType: String(formData.get("dealType")),
    propertyType: String(formData.get("propertyType")),
    status: String(formData.get("status") || "ACTIVE"),
    ownershipSource: String(formData.get("ownershipSource") || "AGENCY"),
    price: (formData.get("price") as string) || undefined,
    rentPrice: (formData.get("rentPrice") as string) || undefined,
    mortgagePrice: (formData.get("mortgagePrice") as string) || undefined,
    area: String(formData.get("area")),
    rooms: String(formData.get("rooms") || "0"),
    city: String(formData.get("city") || "تهران"),
    district: String(formData.get("district")),
    coverImage: String(formData.get("coverImage")),
    featured: formData.get("featured") as string | undefined,
  };

  const slug = raw.slug?.trim() || slugify(raw.title) + "-" + Date.now().toString(36);
  const data = {
    title: raw.title,
    slug,
    description: raw.description,
    dealType: raw.dealType,
    propertyType: raw.propertyType,
    status: raw.status,
    ownershipSource: raw.ownershipSource,
    price: raw.price ? parseFloat(raw.price) : null,
    rentPrice: raw.rentPrice ? parseFloat(raw.rentPrice) : null,
    mortgagePrice: raw.mortgagePrice ? parseFloat(raw.mortgagePrice) : null,
    area: parseFloat(raw.area),
    rooms: parseInt(raw.rooms, 10) || 0,
    city: raw.city,
    district: raw.district,
    coverImage: raw.coverImage,
    featured: raw.featured === "on",
    bathrooms: parseInt(String(formData.get("bathrooms") || "1"), 10),
    amenities: String(formData.get("amenities") || "[]"),
    images: String(formData.get("images") || "[]"),
    lat: formData.get("lat") ? parseFloat(String(formData.get("lat"))) : null,
    lng: formData.get("lng") ? parseFloat(String(formData.get("lng"))) : null,
  };

  if (raw.id) {
    await prisma.property.update({ where: { id: raw.id }, data });
  } else {
    await prisma.property.create({
      data: { ...data, code: propertyCode() },
    });
  }
  revalidatePath("/admin/properties");
  revalidatePath("/properties");
}

export async function deleteProperty(id: string) {
  await requireAdmin();
  await prisma.property.delete({ where: { id } });
  revalidatePath("/admin/properties");
}

export async function saveMaintenance(formData: FormData) {
  await requireAdmin();
  await prisma.maintenanceTicket.create({
    data: {
      propertyId: String(formData.get("propertyId")),
      title: String(formData.get("title")),
      description: String(formData.get("description")),
      priority: String(formData.get("priority") || "MEDIUM"),
      status: "OPEN",
    },
  });
  revalidatePath("/admin/portfolio");
}

export async function updateMaintenanceStatus(id: string, status: string) {
  await requireAdmin();
  await prisma.maintenanceTicket.update({ where: { id }, data: { status } });
  revalidatePath("/admin/portfolio");
}

export async function toggleArticlePublished(id: string, published: boolean) {
  await requireAdmin();
  await prisma.article.update({ where: { id }, data: { published } });
  revalidatePath("/admin/articles");
}
