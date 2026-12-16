import Image from "next/image";
import { getPrimaryAgent, getSettings } from "@/lib/site-data";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "درباره ما" };

export default async function AboutPage() {
  const [settings, agent] = await Promise.all([getSettings(), getPrimaryAgent()]);

  return (
    <div className="container-site max-w-4xl py-10">
      <h1 className="text-3xl font-bold text-primary">درباره {settings?.brandName ?? "آملک"}</h1>
      <p className="mt-6 leading-relaxed text-muted">
        {settings?.about || settings?.tagline}
      </p>
      {agent && (
        <Card className="mt-10 flex flex-col gap-6 p-6 md:flex-row md:items-center">
          {agent.avatarUrl && (
            <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl">
              <Image src={agent.avatarUrl} alt={agent.name} fill className="object-cover" />
            </div>
          )}
          <div>
            <h2 className="text-xl font-semibold">{agent.name}</h2>
            <p className="mt-1 text-sm text-accent">مشاور رسمی املاک</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{agent.bio}</p>
            {agent.phone && (
              <a href={`tel:${agent.phone}`} className="mt-4 inline-block text-primary" dir="ltr">
                {agent.phone}
              </a>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}