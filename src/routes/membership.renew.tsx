import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { NoBackendNotice, PageHero, SubPageLayout } from "@/components/site/blocks";
import { memberNav } from "@/content/data";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/membership/renew")({
  head: () => seo("Renew Membership 2026", "Renew your membership of the Thai (Bangkok) Chapter of ICAI for 2026."),
  component: () => (
    <>
      <PageHero eyebrow="Membership" title="Renew Membership 2026" intro="Renewal instructions for 2026 will be published here once confirmed by the chapter." />
      <SubPageLayout base="/membership" sections={memberNav} current="renew">
        <NoBackendNotice>
          Renewal fees, payment instructions and online payment are not yet available. No payment can be made on this website until verified chapter instructions are supplied.
        </NoBackendNotice>
        <ol className="mt-10 space-y-6">
          {["Check that your contact details are up to date.", "Wait for the chapter's confirmed 2026 renewal instructions.", "Complete renewal using the official method the chapter announces."].map((s, i) => (
            <li key={s} className="flex gap-4"><span className="font-serif text-3xl text-copper">{i + 1}</span><p className="pt-2">{s}</p></li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild variant="copper"><a href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Membership renewal 2026")}`}>Email the chapter</a></Button>
          <Button asChild variant="outline" className="rounded-sm"><a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {site.contact.whatsappDisplay}</a></Button>
          <Button asChild variant="ghost"><Link to="/membership/register">New member? Register</Link></Button>
        </div>
      </SubPageLayout>
    </>
  ),
});
