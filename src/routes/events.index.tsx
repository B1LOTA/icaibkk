import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { EmptyState, EventCard, FilterPills, PageHero, SectionHeading } from "@/components/site/blocks";
import { eventCategories, events, isUpcoming, type EventCategory } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/events/")({
  head: () => seo("Events", "Upcoming and past conferences, webinars, workshops and networking events."),
  component: Events,
});

function Events() {
  const [cat, setCat] = useState<EventCategory | "All">("All");
  const filtered = events.filter((e) => cat === "All" || e.category === cat);
  const upcoming = filtered.filter(isUpcoming).sort((a, b) => a.date.localeCompare(b.date));
  const past = filtered.filter((e) => !isUpcoming(e)).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero eyebrow="Events" title="Programmes that bring the profession together." intro="Conferences, webinars, workshops and networking — in person and online." />
      <div className="container-page py-16">
        <FilterPills label="Filter events by category" options={eventCategories} value={cat} onChange={setCat} />
        <section className="mt-14">
          <SectionHeading eyebrow="Upcoming" title="Upcoming events" />
          {upcoming.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{upcoming.map((e) => <EventCard key={e.slug} event={e} />)}</div> : <EmptyState text="No upcoming events in this category." />}
        </section>
        <section className="mt-20">
          <SectionHeading eyebrow="Archive" title="Past events" />
          {past.length ? <div className="grid gap-6 opacity-90 md:grid-cols-2 lg:grid-cols-3">{past.map((e) => <EventCard key={e.slug} event={e} />)}</div> : <EmptyState text="No past events in this category." />}
        </section>
      </div>
    </>
  );
}
