import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleCard, PageHero, SectionBody, SubPageLayout } from "@/components/site/blocks";
import { articles, heroSlides, mediaSections } from "@/content/data";
import { seo } from "@/lib/seo";

const galleryNames = [
  "Curious About AI Beyond ChatGPT EVENT PHOTOGRAPHS",
  "Curious About AI Beyond ChatGPT OFFICIAL EVENT FLAYER",
  "Bollywood Jamming EVENT PHOTOGRAPHS",
  "Bollywood Jamming OFFICIAL EVENT FLAYER",
  "Inheritance and Succession Planning OFFICIAL EVENT FLAYER",
  "Diwali Dhoom 2024 EVENT PHOTOGRAPHS",
  "Diwali Dhoom 2024 OFFICIAL EVENT FLYER",
  "Navigating Risk with Insurance Strategies EVENT PHOTOGRAPHS",
  "Navigating Risk with Insurance Strategies OFFICIAL EVENT FLYER",
];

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
          {section.slug === "gallery" && (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {heroSlides.map((image, index) => (
                <a
                  key={image.src}
                  href={image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${galleryNames[index] ?? image.alt} in a new tab`}
                  className="block min-w-0 overflow-hidden border border-border bg-card shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <img
                    src={image.src}
                    alt={galleryNames[index] ?? image.alt}
                    width={image.w}
                    height={image.h}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className="aspect-[4/3] w-full object-contain"
                  />
                </a>
              ))}
            </div>
          )}
        </SectionBody>
      </SubPageLayout>
    </>
  );
}
