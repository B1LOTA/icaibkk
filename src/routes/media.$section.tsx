import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArticleCard, PageHero, SectionBody, SubPageLayout } from "@/components/site/blocks";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { articles, gallery, mediaSections } from "@/content/data";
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

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const item = open !== null ? gallery[open] : null;
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((g, i) => (
          <li key={i}>
            <button onClick={() => setOpen(i)} className="block w-full overflow-hidden shadow-card" aria-label={`View larger: ${g.caption}`}>
              <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform hover:scale-[1.03]" />
            </button>
            <p className="mt-2 text-xs text-muted-foreground">{g.caption}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">More approved chapter photographs will be added over time.</p>
      <Dialog open={!!item} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl p-2">
          <DialogTitle className="sr-only">{item?.caption}</DialogTitle>
          {item && <img src={item.src} alt={item.alt} width={item.w} height={item.h} className="w-full" />}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Page() {
  const { section } = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Media" title={section.title} intro={section.intro} />
      <SubPageLayout base="/media" sections={mediaSections} current={section.slug}>
        <SectionBody section={section}>
          {section.slug === "news" && <div className="grid gap-6 md:grid-cols-2">{articles.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>}
          {section.slug === "newsletters" && <div className="mt-8 grid gap-6 md:grid-cols-2">{articles.filter((a) => a.category === "Newsletters").map((a) => <ArticleCard key={a.slug} article={a} />)}</div>}
          {section.slug === "gallery" && <Gallery />}
        </SectionBody>
      </SubPageLayout>
    </>
  );
}
