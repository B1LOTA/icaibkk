import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PlaceholderTag } from "@/components/site/blocks";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy Policy", "Privacy policy of the Thai (Bangkok) Chapter of ICAI."),
  component: () => (
    <>
      <PageHero eyebrow="Information" title="Privacy Policy" />
      <div className="container-page max-w-3xl space-y-5 py-16 leading-relaxed">
        <PlaceholderTag>Draft — pending chapter approval</PlaceholderTag>
        <p>The chapter's approved privacy policy will be published here. It is expected to align with Thailand's Personal Data Protection Act (PDPA).</p>
        <p>This website currently does not store or submit any information entered into its forms. For privacy questions, contact <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
      </div>
    </>
  ),
});
