import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero.jpg";
import communityImg from "@/assets/community.jpg";
import { site } from "@/config/site";
import { articles, benefits, events, isUpcoming, people } from "@/content/data";
import { ArticleCard, CtaBand, EventCard, PersonCard, SectionHeading, TextLink } from "@/components/site/blocks";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("Advancing Professional Excellence Across Borders", site.description),
  component: Home,
});

function Home() {
  const upcoming = events.filter(isUpcoming).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  const [lead, ...rest] = articles;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-teal-deep text-primary-foreground">
        <img src={heroImg} alt="" width={1600} height={1008} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="container-page flex min-h-[78vh] flex-col justify-center py-24">
          <p className="eyebrow animate-in fade-in slide-in-from-bottom-2 duration-700">An international professional institute</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.02] md:text-7xl animate-in fade-in slide-in-from-bottom-3 duration-700">
            Advancing Professional Excellence <em className="text-copper">Across Borders</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
            We support professionals through continuing development, the exchange of knowledge and meaningful international collaboration.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="copper" size="lg"><Link to="/membership">Explore Membership</Link></Button>
            <Button asChild variant="outlineLight" size="lg" className="rounded-sm"><Link to="/events">Discover Events</Link></Button>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-14 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-4 text-4xl text-teal md:text-5xl">A professional home for a connected world.</h2>
          <div className="rule-copper my-8" />
          <p className="leading-relaxed text-muted-foreground">
            {site.name} brings together professionals working across countries and disciplines. Our mission is to raise standards of practice, foster lifelong learning and create opportunities for members to learn from one another.
          </p>
          <div className="mt-8"><TextLink to="/about">About the Institute</TextLink></div>
        </div>
        <img src={communityImg} alt="Members in a roundtable discussion" width={1200} height={912} loading="lazy" className="aspect-[4/3] w-full object-cover shadow-card" />
      </section>

      <section className="bg-card py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Membership benefits" title="Support at every stage of your career." action={<TextLink to="/membership">All benefits</TextLink>} />
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="bg-card p-8 transition-colors hover:bg-ivory">
                <b.icon className="h-7 w-7 text-copper" strokeWidth={1.4} />
                <h3 className="mt-6 text-2xl text-teal">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHeading eyebrow="Upcoming events" title="Learn, connect and contribute." action={<TextLink to="/events">View all events</TextLink>} />
        <div className="grid gap-6 md:grid-cols-3">{upcoming.map((e) => <EventCard key={e.slug} event={e} />)}</div>
      </section>

      <section className="bg-muted py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Insights & announcements" title="Latest from the Institute." action={<TextLink to="/insights">All insights</TextLink>} />
          <div className="grid gap-6 lg:grid-cols-3">
            {lead && <div className="lg:row-span-2"><ArticleCard article={lead} feature /></div>}
            {rest.slice(0, 4).map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHeading eyebrow="Leadership" title="Guided by experienced professionals." action={<TextLink to="/leadership">Meet the leadership</TextLink>} />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">{people.slice(0, 4).map((p) => <PersonCard key={p.role} person={p} />)}</div>
      </section>

      <section className="bg-teal py-24 text-primary-foreground">
        <div className="container-page">
          <SectionHeading light align="center" eyebrow="International community" title="Partners & collaborators" intro="Partner and collaborator logos will appear here once relationships are confirmed and approved." />
          <div className="grid grid-cols-2 gap-px bg-primary-foreground/10 md:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex h-28 items-center justify-center bg-teal">
                <span className="placeholder-tag">Partner logo</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
