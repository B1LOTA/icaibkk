import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Megaphone, Compass, HeartHandshake, Newspaper, Images, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import { articles, benefits, eventCategories, events, images, isUpcoming, people, sponsorshipBenefits, type EventCategory } from "@/content/data";
import { ArticleCard, CtaBand, EmptyState, EventCard, FilterPills, PersonCard, PlaceholderTag, SectionHeading, TextLink } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("Connecting Chartered Accountants in Thailand", "The Thai (Bangkok) Chapter of ICAI — networking, knowledge sharing, CPD and community for ICAI members in Thailand."),
  component: Home,
});

const announcements = [
  "Membership Renewal 2026 — details will be announced by the chapter.",
  "Chapter events from FY 2024–25 and FY 2025–26 are listed on the Events page.",
];

function Home() {
  const [cat, setCat] = useState<EventCategory | "All">("All");
  // Show upcoming events when there are any; otherwise the most recent past events.
  const hasUpcoming = events.some(isUpcoming);
  const shown = events
    .filter((e) => isUpcoming(e) === hasUpcoming)
    .filter((e) => cat === "All" || e.category === cat)
    .sort((a, b) => (hasUpcoming ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)))
    .slice(0, 3);
  return (
    <>
      <HeroCarousel />

      <section aria-label="Announcements" className="border-b border-border bg-card">
        <div className="container-page flex flex-col gap-3 py-4 text-sm md:flex-row md:items-center md:gap-6">
          <span className="inline-flex items-center gap-2 eyebrow"><Megaphone className="h-4 w-4" aria-hidden /> Announcements</span>
          <ul className="flex flex-1 flex-col gap-1 md:flex-row md:gap-8">
            {announcements.map((a) => <li key={a} className="text-muted-foreground">{a}</li>)}
          </ul>
          <PlaceholderTag>Editable notices</PlaceholderTag>
        </div>
      </section>

      <section className="container-page grid gap-14 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow">About the chapter</p>
          <h2 className="mt-4 text-4xl text-teal md:text-5xl">A professional home for ICAI members in Thailand.</h2>
          <div className="rule-copper my-8" />
          <p className="leading-relaxed text-muted-foreground">
            The Thai (Bangkok) Chapter of ICAI brings together Chartered Accountants and ICAI members living and working in Thailand — offering a platform to connect, learn from one another and build a supportive professional community.
          </p>
          <div className="mt-8"><TextLink to="/chapter/about">Learn more</TextLink></div>
        </div>
        <figure>
          <img src={images.members.src} alt={images.members.alt} width={images.members.w} height={images.members.h} loading="lazy" className="aspect-[692/443] w-full object-cover shadow-card" />
          <figcaption className="mt-3 text-xs text-muted-foreground">Members of the Thai (Bangkok) Chapter of ICAI</figcaption>
        </figure>
      </section>

      <section className="bg-card py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Membership benefits" title="Why join the chapter." action={<Button asChild variant="copper" size="lg"><Link to="/membership/register">Register Now</Link></Button>} />
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="bg-card p-8 transition-colors hover:bg-ivory">
                <b.icon className="h-7 w-7 text-copper" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-6 text-2xl text-teal">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHeading eyebrow={hasUpcoming ? "Upcoming events" : "Recent events"} title="Learn, connect and contribute." intro="Times are Thailand time (ICT)."
          action={<div className="flex gap-6"><TextLink to="/events">All events</TextLink><TextLink to="/events" search={{ view: "past" }}>Past events</TextLink></div>} />
        <FilterPills label="Filter events by category" options={eventCategories} value={cat} onChange={setCat} />
        <div className="mt-10">
          {shown.length ? <div className="grid gap-6 md:grid-cols-3">{shown.map((e) => <EventCard key={e.slug} event={e} />)}</div> : <EmptyState text="No events in this category yet." />}
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Chapter leadership" title="Managing Committee." intro="Names, titles and photographs will be added once approved by the chapter." action={<TextLink to="/chapter/managing-committee">Meet the committee</TextLink>} />
          <div className="grid gap-6 lg:grid-cols-[1.2fr_2fr]">
            <article className="border-t-2 border-copper bg-card p-8 shadow-card">
              <p className="eyebrow">Chairperson's message</p>
              <p className="mt-5 font-serif text-2xl leading-snug text-teal">A message from the Chairperson will appear here once provided.</p>
              <PlaceholderTag>Placeholder</PlaceholderTag>
              <div className="mt-6"><TextLink to="/chapter/chairpersons-message">Read the message</TextLink></div>
            </article>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">{people.slice(0, 4).map((p, i) => <PersonCard key={i} person={p} />)}</div>
          </div>
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHeading eyebrow="Media & insights" title="News, newsletters and highlights." action={<TextLink to="/media">Visit media</TextLink>} />
        <div className="grid gap-6 lg:grid-cols-3">{articles.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        <ul className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: "/media/gallery", label: "Photo gallery", icon: Images },
            { to: "/media/newsletters", label: "Newsletters", icon: Newspaper },
            { to: "/media/highlights", label: "Event highlights", icon: Sparkles },
            { to: "/media/publications", label: "Publications & downloads", icon: FileText },
          ].map((m) => (
            <li key={m.to} className="bg-background p-6"><m.icon className="h-5 w-5 text-copper" aria-hidden /><div className="mt-3"><TextLink to={m.to}>{m.label}</TextLink></div></li>
          ))}
        </ul>
      </section>

      <section className="bg-teal py-24 text-primary-foreground">
        <div className="container-page grid gap-12 md:grid-cols-2">
          <div>
            <Compass className="h-8 w-8 text-copper" aria-hidden />
            <p className="eyebrow mt-6">New migrants</p>
            <h2 className="mt-4 text-4xl md:text-5xl">New to Thailand?</h2>
            <p className="mt-5 leading-relaxed text-primary-foreground/80">If you are an ICAI member relocating to or newly living in Thailand, the chapter can help you connect with fellow professionals and find official resources.</p>
            <div className="mt-8 flex flex-wrap gap-6"><TextLink light to="/new-migrants">Resources for new arrivals</TextLink><TextLink light to="/contact">Get in touch</TextLink></div>
          </div>
          <div>
            <HeartHandshake className="h-8 w-8 text-copper" aria-hidden />
            <p className="eyebrow mt-6">Sponsorship</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Partner with the chapter.</h2>
            <ul className="mt-5 space-y-2 text-primary-foreground/80">{sponsorshipBenefits.map((b) => <li key={b}>— {b}</li>)}</ul>
            <div className="mt-8"><TextLink light to="/sponsorship">Sponsor enquiry</TextLink></div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
