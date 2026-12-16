import type { Prisma } from "@prisma/client";
import { prisma } from "./db";

export type PropertySearchParams = {
  q?: string;
  dealType?: string;
  propertyType?: string;
  city?: string;
  district?: string;
  minPrice?: string;
  maxPrice?: string;
  minRent?: string;
  maxRent?: string;
  minMortgage?: string;
  maxMortgage?: string;
  minArea?: string;
  maxArea?: string;
  rooms?: string;
  ownershipSource?: string;
  featured?: string;
  amenities?: string | string[];
  status?: string;
};

function parseAmenities(raw?: string | string[]): string[] {
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : raw.split(",");
  return list.map((a) => a.trim()).filter(Boolean);
}

export function buildPropertyWhere(
  params: PropertySearchParams,
  opts?: { admin?: boolean }
): Prisma.PropertyWhereInput {
  const where: Prisma.PropertyWhereInput = {};
  if (!opts?.admin) {
    where.status = params.status || "ACTIVE";
  } else if (params.status) {
    where.status = params.status;
  }

  if (params.q) {
    where.OR = [
      { title: { contains: params.q } },
      { district: { contains: params.q } },
      { neighborhood: { contains: params.q } },
      { description: { contains: params.q } },
      { code: { contains: params.q } },
    ];
  }
  if (params.dealType) where.dealType = params.dealType;
  if (params.propertyType) where.propertyType = params.propertyType;
  if (params.city) where.city = params.city;
  if (params.district) where.district = { contains: params.district };
  if (params.ownershipSource) where.ownershipSource = params.ownershipSource;
  if (params.featured === "true" || params.featured === "1") where.featured = true;
  if (params.rooms) {
    const r = parseInt(params.rooms, 10);
    if (!Number.isNaN(r)) where.rooms = { gte: r };
  }
  if (params.minArea || params.maxArea) {
    where.area = {};
    if (params.minArea) where.area.gte = parseFloat(params.minArea);
    if (params.maxArea) where.area.lte = parseFloat(params.maxArea);
  }
  if (params.minPrice || params.maxPrice) {
    const range: Prisma.FloatNullableFilter = {};
    if (params.minPrice) range.gte = parseFloat(params.minPrice);
    if (params.maxPrice) range.lte = parseFloat(params.maxPrice);
    where.AND = [
      ...(Array.isArray(where.AND) ? where.AND : where.AND ? [where.AND] : []),
      {
        OR: [
          { dealType: "SALE", price: range },
          { dealType: { in: ["RENT", "MORTGAGE_RENT"] }, rentPrice: range },
        ],
      },
    ];
  }
  if (params.minRent || params.maxRent) {
    const range: Prisma.FloatNullableFilter = {};
    if (params.minRent) range.gte = parseFloat(params.minRent);
    if (params.maxRent) range.lte = parseFloat(params.maxRent);
    where.AND = [
      ...(Array.isArray(where.AND) ? where.AND : where.AND ? [where.AND] : []),
      {
        OR: [
          { dealType: { in: ["RENT", "MORTGAGE_RENT"] }, rentPrice: range },
          { dealType: "MORTGAGE", mortgagePrice: range },
        ],
      },
    ];
  }
  if (params.minMortgage || params.maxMortgage) {
    const range: Prisma.FloatNullableFilter = {};
    if (params.minMortgage) range.gte = parseFloat(params.minMortgage);
    if (params.maxMortgage) range.lte = parseFloat(params.maxMortgage);
    where.mortgagePrice = range;
  }

  const amenities = parseAmenities(params.amenities);
  for (const am of amenities) {
    where.amenities = { contains: am };
  }

  return where;
}

export async function getProperties(params: PropertySearchParams, take = 24) {
  const where = buildPropertyWhere(params);
  return prisma.property.findMany({
    where,
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take,
    include: { agent: { select: { name: true, phone: true } } },
  });
}

export async function getSiteSettings() {
  return prisma.siteSettings.findUnique({ where: { id: "main" } });
}

export async function incrementPropertyViews(id: string) {
  await prisma.property.update({ where: { id }, data: { views: { increment: 1 } } });
}