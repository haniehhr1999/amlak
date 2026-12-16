import { ArticlesList } from "@/components/admin/ArticlesList";
import { prisma } from "@/lib/db";

export default async function AdminArticlesPage() {
  const articles = await prisma.article.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <h1 className="text-2xl font-bold text-primary">مقالات</h1>
      <div className="mt-6">
        <ArticlesList articles={articles} />
      </div>
    </div>
  );
}

