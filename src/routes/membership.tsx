import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/site/blocks";
import { benefits, faqs, membershipCategories } from "@/content/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/membership")({
  head: () => seo("Membership", "Membership benefits, categories, eligibility and how to apply."),
  component: Membership,
});

function Membership() {
  return (
    <>
      <PageHero eyebrow="Membership" title="Belong to a community that advances your practice." intro="Explore the benefits of membership, find the category that fits your career stage, and begin your application." />
      <section className="container-page py-24">
        <SectionHeading eyebrow="Benefits" title="What membership offers." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="flex gap-5 bg-card p-6 shadow-card">
              <b.icon className="h-6 w-6 shrink-0 text-copper" strokeWidth={1.5} />
              <div><h3 className="text-xl text-teal">{b.title}</h3><p className="mt-2 text-sm text-muted-foreground">{b.text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-card py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Categories" title="Find the right membership." intro="Categories, criteria and fees shown here are indicative placeholders pending approval." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {membershipCategories.map((c) => (
              <div key={c.name} className={cn("flex flex-col border p-7", c.featured ? "border-teal bg-teal text-primary-foreground" : "border-border bg-ivory")}>
                <p className="eyebrow">{c.featured ? "Most common" : "Category"}</p>
                <h3 className={cn("mt-3 text-3xl", !c.featured && "text-teal")}>{c.name}</h3>
                <p className={cn("mt-3 text-sm", c.featured ? "text-primary-foreground/75" : "text-muted-foreground")}>{c.for}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {c.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />{f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page grid gap-14 py-24 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow">Eligibility</p>
          <h2 className="mt-4 text-4xl text-teal">Who can join</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">Eligibility generally reflects qualifications, experience and a commitment to the Institute's code of conduct. Full criteria for each category will be published once approved.</p>
          <span className="placeholder-tag mt-4">Criteria to be confirmed</span>
        </div>
        <div>
          <p className="eyebrow">FAQs</p>
          <Accordion type="single" collapsible className="mt-4">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`}>
                <AccordionTrigger className="font-serif text-xl text-teal hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <section id="apply" className="scroll-mt-32 bg-indigo text-secondary-foreground">
        <div className="container-page py-20 text-center">
          <p className="eyebrow">Apply</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl md:text-5xl">Ready to begin your application?</h2>
          <p className="mx-auto mt-5 max-w-xl text-secondary-foreground/75">Online applications will open soon. In the meantime, get in touch and our membership team will guide you through the next steps.</p>
          <Button asChild variant="copper" size="lg" className="mt-8"><Link to="/contact" search={{ topic: "Membership" }}>Enquire about membership</Link></Button>
        </div>
      </section>
    </>
  );
}
