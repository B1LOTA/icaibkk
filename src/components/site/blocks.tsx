import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, ExternalLink, MapPin, MonitorSmartphone, User } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatDate, images, people, type Article, type EventItem, type Person, type Section } from "@/content/data";
import { Button } from "@/components/ui/button";
import { NavLink } from "./NavLink";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden bg-teal text-primary-foreground">
      <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-copper/30" />
      <div aria-hidden className="absolute -right-8 top-20 h-64 w-64 rounded-full border border-copper/20" />
      <div className="container-page relative py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl">{title}</h1>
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

export function TextLink({ children, to, search, light }: { children: ReactNode; to: string; search?: Record<string, string> | undefined; light?: boolean }) {
  return (
    <NavLink to={to} search={search} className={cn("group inline-flex items-center gap-2 text-sm font-semibold tracking-wide", light ? "text-primary-foreground" : "text-teal")}>
      {children}
      <ArrowRight className="h-4 w-4 text-copper transition-transform group-hover:translate-x-1" />
    </NavLink>
  );
}

export function PlaceholderTag({ children = "Placeholder" }: { children?: ReactNode }) {
  return <span className="placeholder-tag">{children}</span>;
}

export function EventCard({ event }: { event: EventItem }) {
  const img = images[event.image];
  return (
    <article className="group flex flex-col border border-border bg-card shadow-card">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img src={img.src} alt="" width={img.w} height={img.h} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 bg-card px-2 py-0.5 text-[0.65rem] uppercase tracking-widest text-copper">Illustrative sample</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="eyebrow">{event.category}</span>
        <h3 className="mt-3 text-2xl text-teal">{event.title}</h3>
        <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-copper" aria-hidden />{formatDate(event.date)} · {event.time}</li>
          <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-copper" aria-hidden />{event.location}</li>
          <li className="flex items-center gap-2"><MonitorSmartphone className="h-3.5 w-3.5 text-copper" aria-hidden />{event.format}</li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{event.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <Link to="/events/$slug" params={{ slug: event.slug }} className="group/l inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-teal">
            Details <ArrowRight className="h-4 w-4 text-copper transition-transform group-hover/l:translate-x-1" />
          </Link>
          <Button asChild size="sm" variant="copper" className="rounded-sm"><Link to="/events/$slug" params={{ slug: event.slug }} hash="register">Register interest</Link></Button>
        </div>
      </div>
    </article>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col border-t-2 border-copper bg-card p-7 shadow-card">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="eyebrow">{article.category}</span>
        <span className="text-muted-foreground">{formatDate(article.date)}</span>
      </div>
      <h3 className="mt-5 text-2xl text-teal">
        <Link to="/media/news/$slug" params={{ slug: article.slug }} className="decoration-copper underline-offset-4 hover:underline">{article.title}</Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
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

export function PeopleGrid({ group }: { group: Person["group"] }) {
  return <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{people.filter((p) => p.group === group).map((p, i) => <PersonCard key={i} person={p} />)}</div>;
}

export function CtaBand() {
  return (
    <section className="bg-indigo text-secondary-foreground">
      <div className="container-page grid items-center gap-8 py-20 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow">Join the chapter</p>
          <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">Be part of the ICAI community in Thailand.</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="copper" size="lg"><Link to="/membership/register">Register Now</Link></Button>
          <Button asChild variant="outlineLight" size="lg" className="rounded-sm"><Link to="/membership/renew">Renew Membership 2026</Link></Button>
          <Button asChild variant="outlineLight" size="lg" className="rounded-sm"><Link to="/contact">Contact the Chapter</Link></Button>
        </div>
      </div>
    </section>
  );
}

export function FilterPills<T extends string>({ options, value, onChange, label }: { options: T[]; value: T | "All"; onChange: (v: T | "All") => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {(["All", ...options] as (T | "All")[]).map((o) => (
        <button key={o} aria-pressed={value === o} onClick={() => onChange(o)}
          className={cn("rounded-full border px-4 py-1.5 text-sm transition-colors", value === o ? "border-teal bg-teal text-primary-foreground" : "border-border bg-card text-foreground hover:border-copper")}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ text }: { text: string }) {
  return <p role="status" className="border border-dashed border-border bg-card p-10 text-center text-muted-foreground">{text}</p>;
}

// Shared layout for sub-pages: side navigation + content.
export function SubPageLayout({ base, sections, current, children }: { base: string; sections: { slug: string; label: string }[]; current?: string; children: ReactNode }) {
  return (
    <div className="container-page grid grid-cols-1 gap-10 py-12 md:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
      <nav aria-label="Section" className="min-w-0 lg:sticky lg:top-48 lg:self-start">
        <ul className="flex gap-2 overflow-x-auto border-b border-border pb-3 lg:flex-col lg:gap-0 lg:border-b-0 lg:border-l lg:pb-0">
          {sections.map((s) => (
            <li key={s.slug} className="shrink-0">
              <NavLink to={`${base}/${s.slug}`} className={cn("block whitespace-nowrap px-3 py-2 text-sm lg:border-l-2 lg:-ml-px", current === s.slug ? "border-copper font-semibold text-teal" : "border-transparent text-muted-foreground hover:text-teal")}>
                {s.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function SectionBody({ section, children }: { section: Section; children?: ReactNode }) {
  return (
    <div>
      {section.placeholder && <PlaceholderTag>Draft — awaiting chapter approval</PlaceholderTag>}
      <div className="mt-4 max-w-3xl space-y-5 leading-relaxed text-foreground/85">
        {section.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      {section.external && (
        <a href={section.external.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal">
          {section.external.label} <ExternalLink className="h-4 w-4 text-copper" />
        </a>
      )}
      {section.people && <div className="mt-6"><PeopleGrid group={section.people} /></div>}
      {children}
    </div>
  );
}

export function NoBackendNotice({ children }: { children: ReactNode }) {
  return <div role="note" className="border-l-2 border-copper bg-muted px-5 py-4 text-sm text-muted-foreground">{children}</div>;
}
