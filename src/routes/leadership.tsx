import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, PersonCard, SectionHeading } from "@/components/site/blocks";
import { people } from "@/content/data";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/leadership")({
  head: () => seo("Leadership", `The Board and committees of ${site.name}.`),
  component: Leadership,
});

function Leadership() {
  return (
    <>
      <PageHero eyebrow="Leadership" title="Leadership & committees" intro="The Institute is guided by a Board and specialist committees of volunteer professionals. Profiles will be added once confirmed." />
      {(["Board", "Committee"] as const).map((g, i) => (
        <section key={g} className={i ? "bg-card py-24" : "py-24"}>
          <div className="container-page">
            <SectionHeading eyebrow={g === "Board" ? "Governance" : "Committees"} title={g === "Board" ? "Board of Directors" : "Committee Chairs"} />
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {people.filter((p) => p.group === g).map((p) => <PersonCard key={p.role} person={p} />)}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
