import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, NoBackendNotice, PageHero, SectionHeading } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/new-migrants")({
  head: () => seo("New Migrants", "Support and official resources for ICAI members relocating to Thailand."),
  component: NewMigrants,
});

const official = [
  { label: "Royal Thai Immigration Bureau", href: "https://www.immigration.go.th/" },
  { label: "Thailand Ministry of Foreign Affairs — Visa information", href: "https://www.mfa.go.th/en/page/visa-and-work-permit" },
  { label: "Embassy of India, Bangkok", href: "https://embassyofindiabangkok.gov.in/" },
  { label: "Board of Investment of Thailand", href: "https://www.boi.go.th/" },
  { label: "Federation of Accounting Professions (Thailand)", href: "https://www.tfac.or.th/" },
  { label: "ICAI — official website", href: "https://www.icai.org/" },
];

const blocks = [
  { title: "Welcome to Thailand", text: "Moving to a new country is a big step. The chapter welcomes ICAI members who have recently arrived in or are planning a move to Thailand." },
  { title: "Professional networking", text: "Chapter events offer a way to meet Chartered Accountants and finance professionals already established in Thailand." },
  { title: "Community connections", text: "Social and community gatherings help members and their families settle in and build friendships." },
  { title: "Practical settlement resources", text: "Refer to the official sources below for current requirements. Rules change, so always confirm details directly with the relevant authority." },
];

function NewMigrants() {
  return (
    <>
      <PageHero eyebrow="New migrants" title="Welcome to Thailand" intro="Connecting ICAI members who are new to Thailand with the chapter community." />
      <section className="container-page py-20">
        <div className="grid gap-px bg-border md:grid-cols-2">
          {blocks.map((b) => <div key={b.title} className="bg-card p-8"><h2 className="text-2xl text-teal">{b.title}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p></div>)}
        </div>
      </section>
      <section className="bg-card py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Official resources" title="Verified official sources." />
          <NoBackendNotice>The chapter does not provide visa, immigration, employment or legal advice. Please consult the official authorities or a qualified adviser.</NoBackendNotice>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {official.map((o) => (
              <li key={o.href}><a href={o.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-border bg-background p-5 text-sm font-medium text-teal hover:border-copper">{o.label} <ExternalLink className="h-4 w-4 text-copper" aria-hidden /></a></li>
            ))}
          </ul>
          <div className="mt-10"><Button asChild variant="copper" size="lg"><Link to="/contact">Contact the chapter</Link></Button></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
