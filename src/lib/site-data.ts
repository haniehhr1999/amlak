import { prisma } from "./db";

export function getSettings() {
  return prisma.siteSettings.findUnique({ where: { id: "main" } });
}

export function getFeaturedProperties(limit = 6) {
  return prisma.property.findMany({
    where: { status: "ACTIVE", featured: true },
    take: limit,
    orderBy: { createdAt: "desc" },
  });
}

export function getNeighborhoods() {
  return prisma.neighborhood.findMany({ orderBy: { name: "asc" } });
}

export function getTestimonials() {
  return prisma.testimonial.findMany({
    where: { featured: true },
    take: 6,
    orderBy: { createdAt: "desc" },
  });
}

export function getPublishedArticles(limit?: number) {
  return prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { author: { select: { name: true } } },
  });
}

export function getPrimaryAgent() {
  return prisma.user.findFirst({
    where: { role: { in: ["ADMIN", "AGENT"] } },
    orderBy: { createdAt: "asc" },
  });
}