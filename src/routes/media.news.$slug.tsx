import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PlaceholderTag } from "@/components/site/blocks";
import { articles, formatDate } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/media/news/$slug")({
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => seo(loaderData?.article.title ?? "News", loaderData?.article.excerpt ?? "Chapter news.", "article"),
  component: Page,
});

function Page() {
  const { article } = Route.useLoaderData();
  return (
    <article className="container-page max-w-3xl py-20">
      <Link to="/media/$section" params={{ section: "news" }} className="inline-flex items-center gap-2 text-sm text-teal"><ArrowLeft className="h-4 w-4" /> News & announcements</Link>
      <p className="eyebrow mt-10">{article.category} · {formatDate(article.date)}</p>
      <h1 className="mt-4 text-4xl text-teal md:text-5xl">{article.title}</h1>
      <div className="mt-4"><PlaceholderTag>Placeholder content</PlaceholderTag></div>
      <div className="mt-10 space-y-5 leading-relaxed">{article.body.map((p, i) => <p key={i}>{p}</p>)}</div>
    </article>
  );
}
