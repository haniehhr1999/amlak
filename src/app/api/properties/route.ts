import { NextResponse } from "next/server";
import { buildPropertyWhere } from "@/lib/property-queries";
import { prisma } from "@/lib/db";
import type { PropertySearchParams } from "@/lib/property-queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params: PropertySearchParams = {};
  searchParams.forEach((v, k) => {
    (params as Record<string, string>)[k] = v;
  });
  const idsParam = searchParams.get("ids");
  const take = Math.min(parseInt(searchParams.get("take") || "50", 10), 100);
  const where = buildPropertyWhere(params);
  if (idsParam) {
    const ids = idsParam.split(",").filter(Boolean);
    if (ids.length) (where as { id?: { in: string[] } }).id = { in: ids };
  }
  const properties = await prisma.property.findMany({
    where,
    take: idsParam ? 10 : take,
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ properties });
}