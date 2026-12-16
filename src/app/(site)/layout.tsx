import { SiteShell } from "@/components/layout/SiteShell";

export const instant = false;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}