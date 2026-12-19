import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleCard, PageHero, SectionBody, SubPageLayout } from "@/components/site/blocks";
import { articles, mediaSections } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/media/$section")({
  loader: ({ params }) => {
    const section = mediaSections.find((s) => s.slug === params.section);
    if (!section) throw notFound();
    return { section };
  },
  head: ({ loaderData }) => seo(loaderData?.section.title ?? "Media", loaderData?.section.intro ?? "Chapter media."),
  component: Page,
});


function Page() {
  const { section } = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Media" title={section.title} intro={section.intro} />
      <SubPageLayout base="/media" sections={mediaSections} current={section.slug}>
        <SectionBody section={section}>
          {section.slug === "news" && <div className="grid gap-6 md:grid-cols-2">{articles.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>}
          {section.slug === "newsletters" && <div className="mt-8 grid gap-6 md:grid-cols-2">{articles.filter((a) => a.category === "Newsletters").map((a) => <ArticleCard key={a.slug} article={a} />)}</div>}
          {section.slug === "gallery" && <p className="mt-8 text-sm text-muted-foreground">Approved chapter photographs will be added when available.</p>}
        </SectionBody>
      </SubPageLayout>
    </>
  );
}
