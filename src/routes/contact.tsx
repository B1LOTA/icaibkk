import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Mail } from "lucide-react";
import { PageHero } from "@/components/site/blocks";
import { SimpleForm } from "@/components/site/form";
import { WhatsAppIcon } from "@/components/site/icons";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ topic: z.string().optional() }),
  head: () => seo("Contact", "Contact the Thai (Bangkok) Chapter of ICAI by WhatsApp or email."),
  component: Contact,
});

function Contact() {
  const { topic } = Route.useSearch();
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact the Chapter" intro="We're happy to help with membership, events and general enquiries." />
      <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-card p-6 shadow-card hover:ring-1 hover:ring-copper">
            <WhatsAppIcon className="h-6 w-6 text-copper" /><div><p className="eyebrow">WhatsApp</p><p className="mt-1 text-lg text-teal">{site.contact.whatsappDisplay}</p></div>
          </a>
          <a href={`mailto:${site.contact.email}`} className="flex items-center gap-4 bg-card p-6 shadow-card hover:ring-1 hover:ring-copper">
            <Mail className="h-6 w-6 text-copper" aria-hidden /><div><p className="eyebrow">Email</p><p className="mt-1 text-lg text-teal">{site.contact.email}</p></div>
          </a>
          <p className="text-sm text-muted-foreground">New to Thailand? See our <Link to="/new-migrants" className="text-teal underline">resources for new arrivals</Link>.</p>
        </div>
        <SimpleForm what="message" submitLabel="Check & continue" fields={[
          { name: "name", label: "Full name", required: true, autoComplete: "name" },
          { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
          { name: "subject", label: "Subject", required: true, full: true, defaultValue: topic },
          { name: "message", label: "Message", textarea: true, required: true, full: true },
        ]} />
      </div>
    </>
  );
}
