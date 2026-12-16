import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const visitorId = searchParams.get("visitorId");
  if (!visitorId) {
    return NextResponse.json({ propertyIds: [] });
  }
  const favorites = await prisma.favorite.findMany({
    where: { visitorId },
    select: { propertyId: true },
  });
  return NextResponse.json({ propertyIds: favorites.map((f) => f.propertyId) });
}

export async function POST(request: Request) {
  const body = await request.json();
  const visitorId = body.visitorId as string;
  const propertyId = body.propertyId as string;
  if (!visitorId || !propertyId) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  await prisma.favorite.upsert({
    where: { visitorId_propertyId: { visitorId, propertyId } },
    create: { visitorId, propertyId },
    update: {},
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const visitorId = searchParams.get("visitorId");
  const propertyId = searchParams.get("propertyId");
  if (!visitorId || !propertyId) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  await prisma.favorite.deleteMany({ where: { visitorId, propertyId } });
  return NextResponse.json({ ok: true });
}