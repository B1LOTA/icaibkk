import { createFileRoute, notFound } from "@tanstack/react-router";
import { CtaBand, PageHero, SectionBody, SubPageLayout, TextLink } from "@/components/site/blocks";
import { benefits, memberNav, membershipSections } from "@/content/data";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";


export const Route = createFileRoute("/membership/$section")({
  loader: ({ params }) => {
    const section = membershipSections.find((s) => s.slug === params.section);
    if (!section) throw notFound();
    return { section };
  },
  head: ({ loaderData }) => seo(loaderData?.section.title ?? "Membership", loaderData?.section.intro ?? "Membership of the chapter."),
  component: Page,
});

function Page() {
  const { section } = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Membership" title={section.title} intro={section.intro} />
      <SubPageLayout base="/membership" sections={memberNav} current={section.slug}>
        <SectionBody section={section}>
          {section.slug === "benefits" && (
            <div className="grid gap-px bg-border sm:grid-cols-2">
              {benefits.map((b) => <div key={b.title} className="bg-card p-6"><b.icon className="h-6 w-6 text-copper" aria-hidden /><h3 className="mt-4 text-xl text-teal">{b.title}</h3><p className="mt-2 text-sm text-muted-foreground">{b.text}</p></div>)}
            </div>
          )}
          {(section.slug === "feedback" || section.slug === "volunteering") && (
            <div className="mt-8 flex flex-wrap gap-6">
              <a className="text-sm font-semibold text-teal underline" href={`mailto:${site.contact.email}?subject=${encodeURIComponent(section.title)}`}>Email {site.contact.email}</a>
              <TextLink to="/contact">Contact form</TextLink>
            </div>
          )}
        </SectionBody>
      </SubPageLayout>
      <CtaBand />
    </>
  );
}
