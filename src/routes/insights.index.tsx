import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArticleCard, EmptyState, FilterPills, PageHero } from "@/components/site/blocks";
import { articleCategories, articles, type ArticleCategory } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/insights/")({
  head: () => seo("Insights & Resources", "Articles, guidance, announcements and member stories."),
  component: Insights,
});

function Insights() {
  const [cat, setCat] = useState<ArticleCategory | "All">("All");
  const list = articles.filter((a) => cat === "All" || a.category === cat);
  return (
    <>
      <PageHero eyebrow="Insights & resources" title="Knowledge for a profession in motion." intro="Perspectives, practical guidance and news from across the Institute." />
      <div className="container-page py-16">
        <FilterPills label="Filter articles by category" options={articleCategories} value={cat} onChange={setCat} />
        <div className="mt-12">
          {list.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</div> : <EmptyState text="No articles in this category yet." />}
        </div>
      </div>
    </>
  );
}
