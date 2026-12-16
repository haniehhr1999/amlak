import { notFound } from "next/navigation";
import Link from "next/link";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { FavoriteButton } from "@/components/property/FavoriteButton";
import { ShareButton } from "@/components/property/ShareButton";
import { CompareToggle } from "@/components/property/CompareToggle";
import { PropertyCard } from "@/components/property/PropertyCard";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import { ViewingForm } from "@/components/forms/ViewingForm";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { DEAL_TYPES, DOCUMENT_TYPES, PROPERTY_TYPES } from "@/lib/constants";
import { prisma } from "@/lib/db";
import { incrementPropertyViews } from "@/lib/property-queries";
import { formatToman, parseJsonArray, toFaDigits } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = await prisma.property.findUnique({ where: { slug } });
  return { title: p?.title ?? "ملک" };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = await prisma.property.findUnique({
    where: { slug },
    include: { agent: true },
  });
  if (!property || property.status !== "ACTIVE") notFound();

  await incrementPropertyViews(property.id);

  const images = [property.coverImage, ...parseJsonArray<string>(property.images)];
  const amenities = parseJsonArray<string>(property.amenities);

  const similar = await prisma.property.findMany({
    where: {
      status: "ACTIVE",
      id: { not: property.id },
      OR: [{ district: property.district }, { dealType: property.dealType }],
    },
    take: 3,
  });

  const deal = DEAL_TYPES[property.dealType as keyof typeof DEAL_TYPES];
  const ptype = PROPERTY_TYPES[property.propertyType as keyof typeof PROPERTY_TYPES];
  const doc = property.documentType
    ? DOCUMENT_TYPES[property.documentType as keyof typeof DOCUMENT_TYPES]
    : null;

  return (
    <div className="container-site py-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <PropertyGallery images={images} title={property.title} />
          <div className="mt-4 flex flex-wrap gap-2">
            <FavoriteButton propertyId={property.id} />
            <ShareButton title={property.title} />
            <CompareToggle propertyId={property.id} />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-primary">{property.title}</h1>
          <p className="mt-1 text-muted">
            {property.city}، {property.district}
            {property.neighborhood ? ` · ${property.neighborhood}` : ""}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone="accent">{deal}</Badge>
            <Badge>{ptype}</Badge>
            {property.verified && <Badge tone="success">تأیید‌شده</Badge>}
          </div>
          <Card className="mt-6 p-6">
            <PriceBlock property={property} />
            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
              <Stat label="متراژ" value={`${toFaDigits(property.area)} متر`} />
              <Stat label="خواب" value={toFaDigits(property.rooms)} />
              <Stat label="طبقه" value={property.floor != null ? toFaDigits(property.floor) : "—"} />
              <Stat label="کد ملک" value={property.code} />
            </dl>
          </Card>
          <section className="mt-8 prose-rtl">
            <h2 className="text-lg font-semibold">توضیحات</h2>
            <p className="mt-3 leading-relaxed text-muted">{property.description}</p>
          </section>
          {amenities.length > 0 && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold">امکانات</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {amenities.map((a) => (
                  <li key={a} className="rounded-full bg-primary/10 px-3 py-1 text-sm">
                    {a}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {(property.lat != null && property.lng != null) && (
            <section className="mt-8">
              <h2 className="text-lg font-semibold">موقعیت</h2>
              <p className="mt-2 text-sm text-muted" dir="ltr">
                {property.lat.toFixed(5)}, {property.lng.toFixed(5)}
              </p>
              <Link href="/map" className="mt-2 inline-block text-sm text-primary hover:underline">
                مشاهده روی نقشه
              </Link>
            </section>
          )}
          {doc && (
            <p className="mt-4 text-sm text-muted">نوع سند: {doc}</p>
          )}
        </div>
        <aside className="space-y-6">
          <Card className="p-6">
            <h2 className="font-semibold">درخواست مشاوره</h2>
            <div className="mt-4">
              <LeadCaptureForm propertyId={property.id} />
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="font-semibold">رزرو بازدید</h2>
            <div className="mt-4">
              <ViewingForm propertyId={property.id} />
            </div>
          </Card>
          {property.agent && (
            <Card className="p-6">
              <p className="text-sm text-muted">مشاور</p>
              <p className="mt-1 font-semibold">{property.agent.name}</p>
              {property.agent.phone && (
                <a href={`tel:${property.agent.phone}`} className="mt-2 block text-primary" dir="ltr">
                  {property.agent.phone}
                </a>
              )}
            </Card>
          )}
        </aside>
      </div>
      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-primary">ملک‌های مشابه</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

function PriceBlock({
  property,
}: {
  property: Awaited<ReturnType<typeof prisma.property.findUnique>> & object;
}) {
  const p = property as NonNullable<Awaited<ReturnType<typeof prisma.property.findUnique>>>;
  return (
    <div className="space-y-2">
      {p.dealType === "SALE" && (
        <p className="text-xl font-bold text-primary">{formatToman(p.price)}</p>
      )}
      {p.dealType === "RENT" && (
        <p className="text-xl font-bold text-primary">اجاره ماهانه: {formatToman(p.rentPrice)}</p>
      )}
      {p.dealType === "MORTGAGE" && (
        <p className="text-xl font-bold text-primary">رهن: {formatToman(p.mortgagePrice)}</p>
      )}
      {p.dealType === "MORTGAGE_RENT" && (
        <>
          <p className="text-xl font-bold text-primary">رهن: {formatToman(p.mortgagePrice)}</p>
          <p className="text-lg text-accent">اجاره: {formatToman(p.rentPrice)}</p>
        </>
      )}
      {p.pricePerMeter && p.dealType === "SALE" && (
        <p className="text-sm text-muted">هر متر: {formatToman(p.pricePerMeter)}</p>
      )}
    </div>
  );
}

