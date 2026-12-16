import { toFaDigits } from "@/lib/utils";

export function StatsStrip({
  stats,
}: {
  stats: { label: string; value: number }[];
}) {
  return (
    <section className="border-y border-border/60 bg-surface py-8">
      <div className="container-site grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-2xl font-bold text-primary md:text-3xl">
              {toFaDigits(s.value)}
            </p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}