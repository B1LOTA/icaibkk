import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PlaceholderTag } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms of Use", "Terms of use for the Thai (Bangkok) Chapter of ICAI website."),
  component: () => (
    <>
      <PageHero eyebrow="Information" title="Terms of Use" />
      <div className="container-page max-w-3xl space-y-5 py-16 leading-relaxed">
        <PlaceholderTag>Draft — pending chapter approval</PlaceholderTag>
        <p>The chapter's approved terms of use will be published here.</p>
        <p>Content on this website is provided for general information. Sample events and placeholder content are illustrative only.</p>
      </div>
    </>
  ),
});
