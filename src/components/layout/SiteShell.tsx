import { getSettings } from "@/lib/site-data";
import { Header } from "./Header";
import { Footer } from "./Footer";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  const brand = settings?.brandName ?? "آملک";

  return (
    <>
      <Header brandName={brand} />
      <main className="flex-1">{children}</main>
      <Footer
        settings={{
          brandName: brand,
          tagline: settings?.tagline ?? "",
          phone: settings?.phone ?? "",
          mobile: settings?.mobile ?? "",
          email: settings?.email ?? "",
          address: settings?.address ?? "",
          workingHours: settings?.workingHours ?? "",
          instagram: settings?.instagram,
        }}
      />
    </>
  );
}