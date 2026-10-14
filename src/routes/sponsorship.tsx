import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PlaceholderTag, SectionHeading } from "@/components/site/blocks";
import { SimpleForm } from "@/components/site/form";
import { sponsorshipBenefits, sponsorshipTiers } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sponsorship")({
  head: () => seo("Sponsorship", "Sponsorship opportunities with the Thai (Bangkok) Chapter of ICAI."),
  component: Sponsorship,
});

function Sponsorship() {
  return (
    <>
      <PageHero eyebrow="Sponsorship" title="Partner with the chapter" intro="Support professional development and community among ICAI members in Thailand." />
      <section className="container-page grid gap-12 py-20 md:grid-cols-2">
        <div>
          <p className="eyebrow">Overview</p>
          <h2 className="mt-4 text-4xl text-teal">Why sponsor?</h2>
          <ul className="mt-6 space-y-3">{sponsorshipBenefits.map((b) => <li key={b} className="border-l-2 border-copper pl-4">{b}</li>)}</ul>
        </div>
        <div>
          <p className="eyebrow">Opportunities</p>
          <div className="mt-4 space-y-4">
            {sponsorshipTiers.map((t, i) => <div key={i} className="bg-card p-6 shadow-card"><h3 className="text-2xl text-teal">{t.name}</h3><p className="mt-2 text-sm text-muted-foreground">{t.text}</p></div>)}
          </div>
          <div className="mt-4"><PlaceholderTag>Tiers to be approved</PlaceholderTag></div>
        </div>
      </section>
      <section className="bg-teal py-20 text-primary-foreground">
        <div className="container-page">
          <SectionHeading light align="center" eyebrow="Current sponsors" title="Our sponsors" intro="Sponsor logos will appear here only with the sponsor's authorisation." />
          <div className="grid grid-cols-2 gap-px bg-primary-foreground/10 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="flex h-28 items-center justify-center bg-teal"><PlaceholderTag>Sponsor logo</PlaceholderTag></div>)}
          </div>
        </div>
      </section>
      <section id="enquiry" className="container-page max-w-3xl py-20">
        <SectionHeading eyebrow="Sponsor enquiry" title="Start a conversation." />
        <SimpleForm what="sponsor enquiry" submitLabel="Check & continue" fields={[
          { name: "org", label: "Organisation", required: true },
          { name: "name", label: "Contact name", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "phone", label: "Phone", type: "tel" },
          { name: "message", label: "Message", textarea: true, required: true, full: true },
        ]} />
      </section>
    </>
  );
}
