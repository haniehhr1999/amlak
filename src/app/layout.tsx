import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "آملک | مشاوره و مدیریت هوشمند املاک",
    template: "%s | آملک",
  },
  description:
    "پلتفرم فارسی املاک آملک — جستجوی ملک، کارشناسی قیمت، ابزار رهن و اجاره، و مدیریت حرفه‌ای پرتفوی.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

/** Prisma-backed pages are request-dynamic; opt out of instant-nav shell validation app-wide. */
export const instant = false;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}