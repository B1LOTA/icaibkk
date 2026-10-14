import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand, PageHero, PlaceholderTag } from "@/components/site/blocks";
import { programs } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/programs/")({
  head: () => seo("Programs", "Professional development, seminars, knowledge sharing and community programs of the chapter."),
  component: () => (
    <>
      <PageHero eyebrow="Programs" title="Chapter programs" intro="Program areas are being finalised by the chapter. Details will be added once approved." />
      <div className="container-page py-16">
        <PlaceholderTag>Program details pending</PlaceholderTag>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <li key={p.slug} className="flex flex-col border-t-2 border-copper bg-card p-7 shadow-card">
              <span className="eyebrow">{p.category}</span>
              <h2 className="mt-4 text-2xl text-teal">{p.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>
              <Link to="/programs/$slug" params={{ slug: p.slug }} className="group mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-teal">View program <ArrowRight className="h-4 w-4 text-copper transition-transform group-hover:translate-x-1" /></Link>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand />
    </>
  ),
});
