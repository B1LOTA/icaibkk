import { createFileRoute } from "@tanstack/react-router";
import { ArticleCard, PageHero, SubPageLayout, TextLink } from "@/components/site/blocks";
import { articles, images, mediaSections } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/media/")({
  head: () => seo("Media", "News, photo gallery, newsletters, publications and event highlights from the chapter."),
  component: () => (
    <>
      <PageHero eyebrow="Media" title="News, photos & publications" intro="The latest from the Thai (Bangkok) Chapter of ICAI." />
      <SubPageLayout base="/media" sections={mediaSections}>
        <div className="grid gap-6 md:grid-cols-2">{articles.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        <figure className="mt-14">
          <img src={images.members.src} alt={images.members.alt} width={images.members.w} height={images.members.h} loading="lazy" className="w-full shadow-card" />
          <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">Members of the Thai (Bangkok) Chapter of ICAI <TextLink to="/media/gallery">Photo gallery</TextLink></figcaption>
        </figure>
      </SubPageLayout>
    </>
  ),
});
