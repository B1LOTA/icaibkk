import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { articles, formatDate } from "@/content/data";
import { ArticleCard } from "@/components/site/blocks";
import { site } from "@/config/site";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.article.title} — ${site.name}` : "Article not found";
    const d = loaderData?.article.excerpt ?? "";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => (
    <div className="container-page py-32 text-center">
      <h1 className="text-4xl text-teal">Article not found</h1>
      <Link to="/insights" className="mt-6 inline-block text-copper underline">Back to insights</Link>
    </div>
  ),
  component: ArticleDetail,
});

function ArticleDetail() {
  const { article } = Route.useLoaderData();
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  return (
    <>
      <article>
        <header className="bg-indigo text-secondary-foreground">
          <div className="container-page max-w-4xl py-20">
            <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-secondary-foreground/70 hover:text-secondary-foreground"><ArrowLeft className="h-4 w-4" />All insights</Link>
            <p className="eyebrow mt-10">{article.category}</p>
            <h1 className="mt-4 text-5xl md:text-6xl">{article.title}</h1>
            <p className="mt-6 text-sm text-secondary-foreground/70">{article.author} · {formatDate(article.date)} · {article.readTime} read</p>
          </div>
        </header>
        <div className="container-page max-w-3xl space-y-6 py-20 text-lg leading-relaxed text-foreground/85">
          <p className="font-serif text-2xl text-teal">{article.excerpt}</p>
          {article.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </article>
      <section className="bg-muted py-20">
        <div className="container-page">
          <h2 className="mb-10 text-3xl text-teal">Further reading</h2>
          <div className="grid gap-6 md:grid-cols-3">{related.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </div>
      </section>
    </>
  );
}
