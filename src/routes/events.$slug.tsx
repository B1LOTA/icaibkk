import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { events, formatDate, isUpcoming } from "@/content/data";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => {
    const event = events.find((e) => e.slug === params.slug);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.event.title} — ${site.name}` : "Event not found";
    const d = loaderData?.event.summary ?? "";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => (
    <div className="container-page py-32 text-center">
      <h1 className="text-4xl text-teal">Event not found</h1>
      <Link to="/events" className="mt-6 inline-block text-copper underline">Back to events</Link>
    </div>
  ),
  component: EventDetail,
});

function EventDetail() {
  const { event } = Route.useLoaderData();
  const upcoming = isUpcoming(event);
  return (
    <>
      <section className="bg-teal text-primary-foreground">
        <div className="container-page py-20">
          <Link to="/events" className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground"><ArrowLeft className="h-4 w-4" />All events</Link>
          <p className="eyebrow mt-10">{event.category}{!upcoming && " · Past event"}</p>
          <h1 className="mt-4 max-w-3xl text-5xl md:text-6xl">{event.title}</h1>
        </div>
      </section>
      <div className="container-page grid gap-12 py-20 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p className="font-serif text-2xl text-teal">{event.summary}</p>
          {event.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <aside className="h-fit border-t-2 border-copper bg-card p-7 shadow-card">
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><Calendar className="h-4 w-4 text-copper" />{formatDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 text-copper" />{event.time}</li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-copper" />{event.location}</li>
          </ul>
          {upcoming ? (
            <>
              <Button asChild variant="copper" size="lg" className="mt-8 w-full"><Link to="/contact" search={{ topic: `Event: ${event.title}` }}>Register interest</Link></Button>
              <p className="mt-3 text-xs text-muted-foreground">Online registration will be available soon.</p>
            </>
          ) : <p className="mt-8 text-sm text-muted-foreground">This event has concluded.</p>}
        </aside>
      </div>
    </>
  );
}
