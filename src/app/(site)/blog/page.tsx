import Image from "next/image";
import Link from "next/link";
import { getPublishedArticles } from "@/lib/site-data";
import { toFaDigits } from "@/lib/utils";

export const metadata = { title: "مجله املاک" };

export default async function BlogPage() {
  const articles = await getPublishedArticles();

  return (
    <div className="container-site py-10">
      <h1 className="text-3xl font-bold text-primary">مجله آملک</h1>
      <p className="mt-2 text-muted">نکات خرید، اجاره و سرمایه‌گذاری</p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {articles.map((a) => (
          <Link
            key={a.id}
            href={`/blog/${a.slug}`}
            className="overflow-hidden rounded-2xl border border-border bg-surface transition hover:shadow-md"
          >
            {a.coverImage && (
              <div className="relative h-48">
                <Image src={a.coverImage} alt="" fill className="object-cover" sizes="50vw" />
              </div>
            )}
            <div className="p-5">
              <time className="text-xs text-muted">
                {toFaDigits(
                  a.createdAt.toLocaleDateString("fa-IR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                )}
              </time>
              <h2 className="mt-2 text-lg font-semibold hover:text-primary">{a.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{a.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

