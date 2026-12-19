import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBand, PageHero, SubPageLayout, TextLink } from "@/components/site/blocks";
import { benefits, memberNav, membershipFigures, membershipFiguresNote } from "@/content/data";
import { seo } from "@/lib/seo";



export const Route = createFileRoute("/membership/")({
  head: () => seo("Membership", "Join or renew your membership of the Thai (Bangkok) Chapter of ICAI."),
  component: () => (
    <>
      <PageHero eyebrow="Membership" title="Membership Overview" intro="Membership is open to ICAI members in Thailand. Categories, eligibility and fees will be published once approved by the chapter." />
      <SubPageLayout base="/membership" sections={memberNav} >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="copper" size="lg"><Link to="/membership/register">Register Now</Link></Button>
          <Button asChild variant="outline" size="lg" className="rounded-sm"><Link to="/membership/renew">Renew Membership 2026</Link></Button>
        </div>
        <h2 className="mt-12 text-3xl text-teal">What membership offers</h2>
        <div className="mt-6 grid gap-px bg-border sm:grid-cols-2">
          {benefits.map((b) => (
            <div key={b.title} className="bg-card p-6"><b.icon className="h-6 w-6 text-copper" aria-hidden /><h3 className="mt-4 text-xl text-teal">{b.title}</h3><p className="mt-2 text-sm text-muted-foreground">{b.text}</p></div>
          ))}
        </div>
        <h2 className="mt-12 text-3xl text-teal">Membership figures</h2>
        <dl className="mt-6 grid gap-px bg-border sm:grid-cols-2">
          {membershipFigures.map((f) => (
            <div key={f.year} className="bg-card p-6">
              <dt className="eyebrow">{f.year}</dt>
              <dd className="mt-3 font-serif text-3xl text-teal">{f.members} Members</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{f.amount}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted-foreground">{membershipFiguresNote}</p>
        <div className="mt-10 flex flex-wrap gap-6"><TextLink to="/membership/types">Types of membership</TextLink><TextLink to="/membership/brochure">Membership brochure</TextLink></div>
      </SubPageLayout>
      <CtaBand />
    </>
  ),
});
