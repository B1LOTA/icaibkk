import { createFileRoute, notFound } from "@tanstack/react-router";
import { CtaBand, PageHero, SectionBody, SubPageLayout } from "@/components/site/blocks";
import { chapterSections } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/chapter/$section")({
  loader: ({ params }) => {
    const section = chapterSections.find((s) => s.slug === params.section);
    if (!section) throw notFound();
    return { section };
  },
  head: ({ loaderData }) => seo(loaderData?.section.title ?? "The Chapter", loaderData?.section.intro ?? "The Thai (Bangkok) Chapter of ICAI."),
  component: Page,
});

function Page() {
  const { section } = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="The Chapter" title={section.title} intro={section.intro} />
      <SubPageLayout base="/chapter" sections={chapterSections} current={section.slug}>
        <SectionBody section={section} />
      </SubPageLayout>
      <CtaBand />
    </>
  );
}
