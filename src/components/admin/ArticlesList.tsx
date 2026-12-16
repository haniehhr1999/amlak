"use client";

import { useTransition } from "react";
import { toggleArticlePublished } from "@/app/actions/admin";

type Article = {
  id: string;
  title: string;
  slug: string;
  published: boolean;
};

export function ArticlesList({ articles }: { articles: Article[] }) {
  const [, startTransition] = useTransition();

  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-surface">
      {articles.map((a) => (
        <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className="font-medium">{a.title}</p>
            <p className="text-xs text-muted" dir="ltr">
              /blog/{a.slug}
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={a.published}
              onChange={(e) =>
                startTransition(() => toggleArticlePublished(a.id, e.target.checked))
              }
            />
            منتشرشده
          </label>
        </div>
      ))}
    </div>
  );
}

