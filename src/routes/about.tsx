import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks";
import { values } from "@/content/data";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";
import communityImg from "@/assets/community.jpg";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", `The mission, vision and values of ${site.name}.`),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Raising the standard of professional practice, together." intro={`${site.name} is an international membership organisation for professionals committed to excellence, integrity and continuous learning.`} />
      <section className="container-page grid gap-12 py-24 md:grid-cols-2">
        {[
          { k: "Our mission", v: "To support professionals across borders through high-quality development, trusted knowledge and a collaborative community." },
          { k: "Our vision", v: "A connected global profession in which every member is equipped to practise with confidence and integrity." },
        ].map((x) => (
          <div key={x.k} className="border-l-2 border-copper pl-8">
            <p className="eyebrow">{x.k}</p>
            <p className="mt-4 font-serif text-3xl leading-snug text-teal">{x.v}</p>
          </div>
        ))}
      </section>
      <section className="bg-card py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Our values" title="What guides us." />
          <div className="grid gap-8 md:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title}>
                <span className="font-serif text-5xl text-copper">0{i + 1}</span>
                <h3 className="mt-3 text-2xl text-teal">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page grid gap-14 py-24 md:grid-cols-2 md:items-center">
        <img src={communityImg} alt="Members in discussion" width={1200} height={912} loading="lazy" className="aspect-[4/3] w-full object-cover shadow-card" />
        <div>
          <p className="eyebrow">History</p>
          <h2 className="mt-4 text-4xl text-teal">Our story</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">The history of the Institute — its founding, milestones and growth — will be added here once approved by the organisation.</p>
          <span className="placeholder-tag mt-4">Client content required</span>
          <h3 className="mt-12 text-3xl text-teal">Organisational overview</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">The Institute is governed by a Board supported by specialist committees covering professional development, membership, events and communications. Details of the governance structure will be confirmed.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
