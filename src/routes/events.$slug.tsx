import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Clock, MapPin, MonitorSmartphone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NoBackendNotice, PlaceholderTag } from "@/components/site/blocks";
import { events, formatDate, images, isUpcoming } from "@/content/data";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => {
    const event = events.find((e) => e.slug === params.slug);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => seo(loaderData?.event.title ?? "Event", loaderData?.event.summary ?? "Chapter event.", "article"),
  notFoundComponent: () => <div className="container-page py-24"><h1 className="text-4xl text-teal">Event not found</h1><Link to="/events" className="mt-6 inline-block underline">Back to events</Link></div>,
  component: EventPage,
});

function EventPage() {
  const { event } = Route.useLoaderData();
  const img = images[event.image];
  const upcoming = isUpcoming(event);
  return (
    <article>
      <div className="relative bg-teal-deep text-primary-foreground">
        <img src={img.src} alt="" width={img.w} height={img.h} className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="container-page relative py-20">
          <Link to="/events" className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"><ArrowLeft className="h-4 w-4" /> All events</Link>
          <p className="eyebrow mt-8">{event.category}</p>
          <h1 className="mt-4 max-w-3xl text-4xl md:text-6xl">{event.title}</h1>
          <div className="mt-6"><PlaceholderTag>Illustrative sample — not a confirmed event</PlaceholderTag></div>
        </div>
      </div>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1fr_22rem]">
        <div className="max-w-2xl space-y-5 leading-relaxed">{event.body.map((p, i) => <p key={i}>{p}</p>)}</div>
        <aside className="h-fit space-y-6 border-t-2 border-copper bg-card p-7 shadow-card">
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Calendar className="h-4 w-4 text-copper" aria-hidden />{formatDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 text-copper" aria-hidden />{event.time} (Thailand time)</li>
            <li className="flex gap-3"><MapPin className="h-4 w-4 text-copper" aria-hidden />{event.location}</li>
            <li className="flex gap-3"><MonitorSmartphone className="h-4 w-4 text-copper" aria-hidden />{event.format}</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 text-copper" aria-hidden /><a href={`mailto:${site.contact.email}`} className="underline">{site.contact.email}</a></li>
          </ul>
          <div id="register" className="scroll-mt-48 space-y-4">
            {upcoming ? (
              <>
                <NoBackendNotice>Online registration is not yet open. Contact the chapter to register your interest.</NoBackendNotice>
                <Button asChild variant="copper" className="w-full"><a href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Event interest: " + event.title)}`}>Register interest by email</a></Button>
              </>
            ) : <p className="text-sm text-muted-foreground">This event has taken place.</p>}
          </div>
        </aside>
      </div>
    </article>
  );
}
