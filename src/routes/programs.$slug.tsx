import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CtaBand, PageHero, PlaceholderTag } from "@/components/site/blocks";
import { programs } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/programs/$slug")({
  loader: ({ params }) => {
    const program = programs.find((p) => p.slug === params.slug);
    if (!program) throw notFound();
    return { program };
  },
  head: ({ loaderData }) => seo(loaderData?.program.title ?? "Program", loaderData?.program.summary ?? "Chapter program."),
  component: Page,
});

function Page() {
  const { program } = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow={program.category} title={program.title} intro={program.summary} />
      <div className="container-page max-w-3xl py-16">
        <Link to="/programs" className="inline-flex items-center gap-2 text-sm text-teal"><ArrowLeft className="h-4 w-4" /> All programs</Link>
        <div className="mt-8"><PlaceholderTag>Awaiting chapter details</PlaceholderTag></div>
        <div className="mt-6 space-y-5 leading-relaxed">{program.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
      <CtaBand />
    </>
  );
}
