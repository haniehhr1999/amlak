import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = await prisma.article.findUnique({ where: { slug } });
  return { title: a?.title ?? "مقاله" };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { author: true },
  });
  if (!article || !article.published) notFound();

  return (
    <article className="container-site max-w-3xl py-10">
      {article.coverImage && (
        <div className="relative mb-8 h-64 overflow-hidden rounded-2xl">
          <Image src={article.coverImage} alt="" fill className="object-cover" priority />
        </div>
      )}
      <h1 className="text-3xl font-bold text-primary">{article.title}</h1>
      {article.author && (
        <p className="mt-2 text-sm text-muted">نویسنده: {article.author.name}</p>
      )}
      <div className="prose-rtl mt-8 whitespace-pre-wrap leading-relaxed text-muted">
        {article.content}
      </div>
    </article>
  );
}