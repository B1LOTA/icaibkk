import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Search } from "lucide-react";
import { EmptyState, EventCard, FilterPills, PageHero } from "@/components/site/blocks";
import { eventCategories, events, isUpcoming, type EventCategory } from "@/content/data";
import { cn } from "@/lib/utils";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/events/")({
  validateSearch: z.object({ view: z.enum(["upcoming", "past"]).optional() }),
  head: () => seo("Events", "Upcoming and past events of the Thai (Bangkok) Chapter of ICAI."),
  component: Events,
});

function Events() {
  const { view = "upcoming" } = Route.useSearch();
  const navigate = useNavigate({ from: "/events/" });
  const [cat, setCat] = useState<EventCategory | "All">("All");
  const [q, setQ] = useState("");
  const list = events
    .filter((e) => (view === "past" ? !isUpcoming(e) : isUpcoming(e)))
    .filter((e) => cat === "All" || e.category === cat)
    .filter((e) => (e.title + e.summary).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (view === "past" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  return (
    <>
      <PageHero eyebrow="Events" title={view === "past" ? "Past Events" : "Upcoming Events"} intro="Professional development, technical seminars, networking and social events. All times are Thailand time (ICT, UTC+7)." />
      <div className="container-page py-16">
        <div role="tablist" aria-label="Event timeframe" className="mb-8 flex gap-6 border-b border-border">
          {(["upcoming", "past"] as const).map((v) => (
            <button key={v} role="tab" aria-selected={view === v} onClick={() => navigate({ search: { view: v === "upcoming" ? undefined : v } })}
              className={cn("-mb-px border-b-2 pb-3 font-serif text-2xl capitalize", view === v ? "border-copper text-teal" : "border-transparent text-muted-foreground")}>{v}</button>
          ))}
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <FilterPills label="Filter events by category" options={eventCategories} value={cat} onChange={setCat} />
          <label className="relative block md:w-72">
            <span className="sr-only">Search events</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events" className="w-full rounded-sm border border-input bg-card py-2.5 pl-9 pr-3 text-sm outline-none focus:border-copper" />
          </label>
        </div>
        <div className="mt-10">
          {list.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((e) => <EventCard key={e.slug} event={e} />)}</div> : <EmptyState text={view === "upcoming" && cat === "All" && !q ? "No upcoming events are listed at the moment. Open the Past tab to see previous chapter events." : "No events match your filters."} />}
        </div>
      </div>
    </>
  );
}
