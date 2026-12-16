"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Heart, GitCompare, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/properties", label: "جستجوی ملک" },
  { href: "/map", label: "نقشه" },
  { href: "/neighborhoods", label: "محله‌ها" },
  { href: "/tools", label: "ابزارها" },
  { href: "/blog", label: "مجله" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
];

export function Header({ brandName = "آملک" }: { brandName?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-surface/95 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
            آ
          </span>
          <span className="text-xl font-bold tracking-tight text-primary">{brandName}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === l.href || pathname.startsWith(l.href + "/")
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:text-primary"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/favorites"
            className="hidden rounded-lg p-2 text-muted hover:bg-primary/10 hover:text-primary sm:flex"
            title="علاقه‌مندی‌ها"
          >
            <Heart className="h-5 w-5" />
          </Link>
          <Link
            href="/compare"
            className="hidden rounded-lg p-2 text-muted hover:bg-primary/10 hover:text-primary sm:flex"
            title="مقایسه"
          >
            <GitCompare className="h-5 w-5" />
          </Link>
          <Button href="/valuation" size="sm" variant="accent" className="hidden md:inline-flex">
            کارشناسی قیمت
          </Button>
          <button
            type="button"
            className="rounded-lg p-2 text-primary lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="منو"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-surface px-4 py-4 lg:hidden animate-fade-in">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 flex gap-2">
            <Button href="/favorites" variant="outline" size="sm" className="flex-1">
              <Heart className="h-4 w-4" /> علاقه‌مندی
            </Button>
            <Button href="/map" variant="outline" size="sm" className="flex-1">
              <MapPin className="h-4 w-4" /> نقشه
            </Button>
          </div>
          <Button href="/valuation" variant="accent" className="mt-3 w-full">
            کارشناسی رایگان قیمت ملک
          </Button>
        </div>
      )}
    </header>
  );
}