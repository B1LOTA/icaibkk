import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, MapPin, Phone, Clock, Info } from "lucide-react";
import { PageHero } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

const searchSchema = z.object({ topic: z.string().optional() });

export const Route = createFileRoute("/contact")({
  validateSearch: searchSchema,
  head: () => seo("Contact", `Get in touch with ${site.name}.`),
  component: Contact,
});

const formSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  subject: z.string().trim().min(3, "Please add a subject").max(150),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000),
});
type Errors = Partial<Record<keyof z.infer<typeof formSchema>, string>>;

const field = "mt-2 w-full rounded-sm border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-copper aria-[invalid=true]:border-destructive";

function Contact() {
  const { topic } = Route.useSearch();
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = formSchema.safeParse(data);
    if (!r.success) {
      const errs: Errors = {};
      r.error.issues.forEach((i) => { errs[i.path[0] as keyof Errors] ??= i.message; });
      setErrors(errs);
      setDone(false);
      return;
    }
    setErrors({});
    setDone(true);
  }

  const items = [
    { icon: Mail, label: "Email", value: site.contact.email },
    { icon: Phone, label: "Phone", value: site.contact.phone },
    { icon: MapPin, label: "Office", value: site.contact.address },
    { icon: Clock, label: "Hours", value: site.contact.hours },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="We'd be glad to hear from you." intro="Questions about membership, events or the Institute — reach out and our team will respond." />
      <div className="container-page grid gap-14 py-20 md:grid-cols-[1fr_1.5fr]">
        <aside>
          <ul className="space-y-6">
            {items.map((i) => (
              <li key={i.label} className="flex gap-4">
                <i.icon className="mt-1 h-5 w-5 text-copper" />
                <div><p className="eyebrow">{i.label}</p><p className="mt-1 text-foreground">{i.value}</p></div>
              </li>
            ))}
          </ul>
          <span className="placeholder-tag mt-6">Placeholder details</span>
        </aside>
        <form noValidate onSubmit={onSubmit} className="bg-card p-8 shadow-card md:p-10">
          {done && (
            <div role="status" className="mb-8 flex gap-3 border-l-2 border-copper bg-ivory p-4 text-sm">
              <Info className="h-5 w-5 shrink-0 text-copper" />
              <p>Your message looks good. Online sending isn't connected yet, so it has <strong>not</strong> been delivered — please email us at {site.contact.email} in the meantime.</p>
            </div>
          )}
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Full name" name="name" error={errors.name} />
            <Field label="Email" name="email" type="email" error={errors.email} />
          </div>
          <div className="mt-6"><Field label="Subject" name="subject" defaultValue={topic} error={errors.subject} /></div>
          <div className="mt-6">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows={6} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
            {errors.message && <p id="message-err" className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
          </div>
          <Button type="submit" variant="default" size="lg" className="mt-8 rounded-sm">Send message</Button>
        </form>
      </div>
    </>
  );
}

function Field({ label, name, type = "text", error, defaultValue }: { label: string; name: string; type?: string; error?: string | undefined; defaultValue?: string | undefined }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <input id={name} name={name} type={type} defaultValue={defaultValue} className={field} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} />
      {error && <p id={`${name}-err`} className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
