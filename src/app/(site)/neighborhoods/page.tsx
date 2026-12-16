import Image from "next/image";
import Link from "next/link";
import { getNeighborhoods } from "@/lib/site-data";
import { formatToman } from "@/lib/utils";

export const metadata = { title: "محله‌ها" };

export default async function NeighborhoodsPage() {
  const neighborhoods = await getNeighborhoods();

  return (
    <div className="container-site py-10">
      <h1 className="text-3xl font-bold text-primary">راهنمای محله‌ها</h1>
      <p className="mt-2 text-muted">تحلیل کوتاه از محله‌های تحت پوشش آملک</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {neighborhoods.map((n) => (
          <Link
            key={n.id}
            href={`/neighborhoods/${n.slug}`}
            className="overflow-hidden rounded-2xl border border-border bg-surface transition hover:shadow-lg"
          >
            {n.coverImage && (
              <div className="relative h-48">
                <Image src={n.coverImage} alt={n.name} fill className="object-cover" sizes="50vw" />
              </div>
            )}
            <div className="p-5">
              <h2 className="text-xl font-semibold">{n.name}</h2>
              {n.avgPrice && (
                <p className="mt-1 text-sm text-accent">میانگین متری: {formatToman(n.avgPrice)}</p>
              )}
              <p className="mt-3 line-clamp-3 text-sm text-muted">{n.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}