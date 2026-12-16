import Image from "next/image";
import Link from "next/link";
import type { Property } from "@prisma/client";
import { Bed, Maximize, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { DEAL_TYPES, PROPERTY_TYPES } from "@/lib/constants";
import { cn, formatToman, toFaDigits } from "@/lib/utils";

function priceLabel(p: Property) {
  if (p.dealType === "SALE") return formatToman(p.price, true);
  if (p.dealType === "RENT") return `اجاره ${formatToman(p.rentPrice, true)}`;
  if (p.dealType === "MORTGAGE") return `رهن ${formatToman(p.mortgagePrice, true)}`;
  return `رهن ${formatToman(p.mortgagePrice, true)} · اجاره ${formatToman(p.rentPrice, true)}`;
}

export function PropertyCard({
  property,
  className,
}: {
  property: Property;
  className?: string;
}) {
  const deal = DEAL_TYPES[property.dealType as keyof typeof DEAL_TYPES] ?? property.dealType;
  const type =
    PROPERTY_TYPES[property.propertyType as keyof typeof PROPERTY_TYPES] ??
    property.propertyType;

  return (
    <Link href={`/properties/${property.slug}`} className={cn("group block", className)}>
      <article className="overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.coverImage}
            alt={property.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width:768px) 100vw, 33vw"
          />
          <div className="absolute inset-x-0 top-0 flex flex-wrap gap-2 p-3">
            <Badge tone="accent">{deal}</Badge>
            {property.featured && <Badge>ویژه</Badge>}
            {property.ownershipSource === "OWNED" && <Badge tone="success">ملک آملک</Badge>}
          </div>
        </div>
        <div className="p-4">
          <p className="line-clamp-1 text-base font-semibold text-foreground group-hover:text-primary">
            {property.title}
          </p>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5" />
            {property.city}، {property.district}
          </p>
          <p className="mt-3 text-sm font-bold text-primary">{priceLabel(property)}</p>
          <p className="sr-only">{type}</p>
          <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted">
            <span className="flex items-center gap-1">
              <Bed className="h-3.5 w-3.5" />
              {toFaDigits(property.rooms)} خواب
            </span>
            <span className="flex items-center gap-1">
              <Maximize className="h-3.5 w-3.5" />
              {toFaDigits(property.area)} متر
            </span>
            <span dir="ltr">{property.code}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}