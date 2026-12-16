import Image from "next/image";
import Link from "next/link";
import { HeroSearch } from "@/components/home/HeroSearch";
import { StatsStrip } from "@/components/home/StatsStrip";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  getFeaturedProperties,
  getNeighborhoods,
  getSettings,
  getTestimonials,
} from "@/lib/site-data";
import { prisma } from "@/lib/db";
import { toFaDigits } from "@/lib/utils";

export default async function HomePage() {
  const [settings, featured, neighborhoods, testimonials, counts] = await Promise.all([
    getSettings(),
    getFeaturedProperties(6),
    getNeighborhoods(),
    getTestimonials(),
    Promise.all([
      prisma.property.count({ where: { status: "ACTIVE" } }),
      prisma.neighborhood.count(),
      prisma.lead.count(),
      prisma.viewing.count({ where: { status: "PENDING" } }),
    ]),
  ]);

  const brand = settings?.brandName ?? "آملک";

  return (
    <>
      <section className="relative min-h-[85vh] flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="container-site relative z-10 py-20 text-white animate-fade-up">
          <p className="text-4xl font-bold tracking-tight sm:text-5xl">{brand}</p>
          <h1 className="mt-4 max-w-2xl text-2xl font-semibold leading-relaxed sm:text-3xl">
            ملک مناسب شما، با مشاوره‌ای که هم بازار را می‌شناسد و هم مالک است
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85">
            {settings?.tagline ??
              "جستجو، مقایسه، کارشناسی قیمت و مدیریت پرتفوی — همه در یک پلتفرم فارسی."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/properties" size="lg" variant="accent">
              مشاهده آگهی‌ها
            </Button>
            <Button href="/map" size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              نقشه املاک
            </Button>
          </div>
          <HeroSearch />
        </div>
      </section>

      <StatsStrip
        stats={[
          { label: "ملک فعال", value: counts[0] },
          { label: "محله تحت پوشش", value: counts[1] },
          { label: "درخواست مشاوره", value: counts[2] },
          { label: "بازدید در صف", value: counts[3] },
        ]}
      />

      <section className="container-site py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-primary">املاک ویژه</h2>
            <p className="mt-1 text-sm text-muted">منتخب تیم آملک برای خرید و سرمایه‌گذاری</p>
          </div>
          <Button href="/properties?featured=true" variant="ghost">
            همه
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-site">
          <h2 className="text-2xl font-bold text-primary">ابزارهای محاسبه</h2>
          <p className="mt-1 text-sm text-muted">محاسبه رهن و اجاره و کمیسیون مطابق عرف بازار</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card className="p-6">
              <h3 className="font-semibold">ماشین‌حساب رهن و اجاره</h3>
              <p className="mt-2 text-sm text-muted">تبدیل افزایش یا کاهش رهن به اجاره ماهانه</p>
              <Button href="/tools/rahn-ejare" className="mt-4" variant="outline">
                شروع محاسبه
              </Button>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold">کمیسیون معامله</h3>
              <p className="mt-2 text-sm text-muted">برآورد هزینه مشاور املاک برای فروش یا اجاره</p>
              <Button href="/tools/commission" className="mt-4" variant="outline">
                محاسبه کمیسیون
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <h2 className="text-2xl font-bold text-primary">محله‌های محبوب تهران</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {neighborhoods.slice(0, 5).map((n) => (
            <Link key={n.id} href={`/neighborhoods/${n.slug}`} className="group overflow-hidden rounded-2xl border border-border bg-surface">
              {n.coverImage && (
                <div className="relative h-40">
                  <Image src={n.coverImage} alt={n.name} fill className="object-cover transition group-hover:scale-105" sizes="400px" />
                </div>
              )}
              <div className="p-4">
                <p className="font-semibold group-hover:text-primary">{n.name}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{n.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="border-y border-border bg-primary/5 py-16">
          <div className="container-site">
            <h2 className="text-center text-2xl font-bold text-primary">نظر مشتریان</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.id} className="p-6">
                  <p className="text-sm leading-relaxed text-muted">«{t.content}»</p>
                  <p className="mt-4 font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                  <p className="mt-2 text-accent">{toFaDigits("★".repeat(t.rating))}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-site py-20 text-center">
        <h2 className="text-2xl font-bold text-primary">قیمت ملک شما چقدر است؟</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          کارشناسان آملک ظرف ۲۴ ساعت بازه قیمتی منصفانه را اعلام می‌کنند.
        </p>
        <Button href="/valuation" size="lg" variant="accent" className="mt-8">
          درخواست کارشناسی رایگان
        </Button>
      </section>
    </>
  );
}

