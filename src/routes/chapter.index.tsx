import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, SectionBody, SubPageLayout } from "@/components/site/blocks";
import { chapterSections } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/chapter/")({
  head: () => seo("The Chapter", "About the Thai (Bangkok) Chapter of ICAI, its mission, leadership and ICAI India."),
  component: () => (
    <>
      <PageHero eyebrow="The Chapter" title="The Thai (Bangkok) Chapter of ICAI" intro="Connecting ICAI members who live and work in Thailand." />
      <SubPageLayout base="/chapter" sections={chapterSections} current="about">
        <h2 className="text-4xl text-teal">About the Chapter</h2>
        <SectionBody section={chapterSections[0]!} />
      </SubPageLayout>
      <CtaBand />
    </>
  ),
});
