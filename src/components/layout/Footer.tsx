import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

type Settings = {
  brandName: string;
  tagline: string;
  phone: string;
  mobile: string;
  email: string;
  address: string;
  workingHours: string;
  instagram?: string | null;
};

export function Footer({ settings }: { settings: Settings }) {
  return (
    <footer className="mt-auto border-t border-border bg-primary text-white">
      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-2xl font-bold">{settings.brandName}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/80">{settings.tagline}</p>
        </div>
        <div>
          <p className="mb-3 font-semibold">دسترسی سریع</p>
          <ul className="space-y-2 text-sm text-white/85">
            <li>
              <Link href="/properties" className="hover:text-accent-light">
                جستجوی ملک
              </Link>
            </li>
            <li>
              <Link href="/tools" className="hover:text-accent-light">
                ابزار رهن و اجاره
              </Link>
            </li>
            <li>
              <Link href="/valuation" className="hover:text-accent-light">
                کارشناسی قیمت
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent-light">
                مقالات
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold">تماس</p>
          <ul className="space-y-2 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <a href={`tel:${settings.phone}`}>{settings.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <a href={`tel:${settings.mobile}`}>{settings.mobile}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              {settings.address}
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold">ساعات کاری</p>
          <p className="text-sm text-white/85">{settings.workingHours}</p>
          {settings.instagram && (
            <p className="mt-4 text-sm">
              اینستاگرام:{" "}
              <span dir="ltr" className="text-accent-light">
                @{settings.instagram}
              </span>
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} {settings.brandName}. تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}