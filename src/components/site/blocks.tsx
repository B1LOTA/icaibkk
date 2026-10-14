import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, MapPin, User } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatDate, type Article, type EventItem, type Person } from "@/content/data";
import { Button } from "@/components/ui/button";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden bg-teal text-primary-foreground">
      <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-copper/30" />
      <div aria-hidden className="absolute -right-8 top-20 h-64 w-64 rounded-full border border-copper/20" />
      <div className="container-page relative py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-5xl md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">{intro}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = "left", light, action }: {
  eyebrow: string; title: string; intro?: string; align?: "left" | "center"; light?: boolean; action?: ReactNode;
}) {
  return (
    <div className={cn("mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between", align === "center" && "items-center text-center md:flex-col md:items-center")}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className={cn("mt-4 text-4xl md:text-5xl", light ? "text-primary-foreground" : "text-teal")}>{title}</h2>
        {intro && <p className={cn("mt-5 text-base leading-relaxed", light ? "text-primary-foreground/75" : "text-muted-foreground")}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function TextLink({ children, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link {...props} className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-teal">
      {children as ReactNode}
      <ArrowRight className="h-4 w-4 text-copper transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function EventCard({ event }: { event: EventItem }) {
  const d = new Date(event.date + "T00:00:00Z");
  return (
    <article className="group flex flex-col border border-border bg-card shadow-card transition-transform hover:-translate-y-1">
      <div className="flex items-stretch border-b border-border">
        <div className="flex w-24 flex-col items-center justify-center bg-teal py-5 text-primary-foreground">
          <span className="font-serif text-4xl leading-none">{d.getUTCDate()}</span>
          <span className="mt-1 text-xs uppercase tracking-widest text-copper">{d.toLocaleString("en-GB", { month: "short", timeZone: "UTC" })}</span>
        </div>
        <div className="flex flex-1 items-center px-5"><span className="eyebrow">{event.category}</span></div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl text-teal">{event.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{event.summary}</p>
        <ul className="mt-5 space-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-copper" />{formatDate(event.date)} · {event.time}</li>
          <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-copper" />{event.location}</li>
        </ul>
        <div className="mt-auto pt-6">
          <Link to="/events/$slug" params={{ slug: event.slug }} className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-teal">
            View details <ArrowRight className="h-4 w-4 text-copper transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ArticleCard({ article, feature }: { article: Article; feature?: boolean }) {
  return (
    <article className={cn("group flex flex-col border-t-2 border-copper bg-card p-7 shadow-card", feature && "bg-indigo text-secondary-foreground")}>
      <div className="flex items-center justify-between text-xs">
        <span className="eyebrow">{article.category}</span>
        <span className={feature ? "text-secondary-foreground/60" : "text-muted-foreground"}>{article.readTime}</span>
      </div>
      <h3 className={cn("mt-5 text-2xl", feature ? "text-secondary-foreground md:text-3xl" : "text-teal")}>
        <Link to="/insights/$slug" params={{ slug: article.slug }} className="hover:underline decoration-copper underline-offset-4">{article.title}</Link>
      </h3>
      <p className={cn("mt-3 text-sm leading-relaxed", feature ? "text-secondary-foreground/75" : "text-muted-foreground")}>{article.excerpt}</p>
      <p className={cn("mt-auto pt-6 text-xs", feature ? "text-secondary-foreground/60" : "text-muted-foreground")}>{formatDate(article.date)}</p>
    </article>
  );
}

export function PersonCard({ person }: { person: Person }) {
  return (
    <article className="bg-card shadow-card">
      <div className="flex aspect-[4/5] items-center justify-center bg-muted">
        <User className="h-16 w-16 text-copper/60" aria-hidden />
      </div>
      <div className="p-5">
        <p className="eyebrow">{person.role}</p>
        <h3 className="mt-2 text-xl text-teal">{person.name}</h3>
        <span className="placeholder-tag mt-3">Placeholder</span>
      </div>
    </article>
  );
}

export function CtaBand() {
  return (
    <section className="bg-indigo text-secondary-foreground">
      <div className="container-page grid items-center gap-8 py-20 md:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow">Membership</p>
          <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">Join a community committed to professional excellence.</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="copper" size="lg"><Link to="/membership" hash="apply">Apply for membership</Link></Button>
          <Button asChild variant="outlineLight" size="lg" className="rounded-sm"><Link to="/contact">Talk to us</Link></Button>
        </div>
      </div>
    </section>
  );
}

export function FilterPills<T extends string>({ options, value, onChange, label }: { options: T[]; value: T | "All"; onChange: (v: T | "All") => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {(["All", ...options] as (T | "All")[]).map((o) => (
        <button
          key={o}
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={cn("rounded-full border px-4 py-1.5 text-sm transition-colors", value === o ? "border-teal bg-teal text-primary-foreground" : "border-border bg-card text-foreground hover:border-copper")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ text }: { text: string }) {
  return <p className="border border-dashed border-border bg-card p-10 text-center text-muted-foreground">{text}</p>;
}
