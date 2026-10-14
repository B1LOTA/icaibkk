import { useState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export const fieldClass = "mt-1.5 w-full rounded-sm border border-input bg-card px-3 py-2.5 text-sm outline-none focus:border-copper aria-[invalid=true]:border-destructive";

export type FieldDef = {
  name: string; label: string; type?: string; required?: boolean; placeholder?: string; hint?: string;
  options?: string[]; textarea?: boolean; pattern?: RegExp; patternMsg?: string; full?: boolean; autoComplete?: string; defaultValue?: string | undefined;
};

export function Field({ f, error }: { f: FieldDef; error?: string | undefined }) {
  const id = `f-${f.name}`;
  const desc = [f.hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = { id, name: f.name, "aria-invalid": !!error, "aria-describedby": desc, "aria-required": f.required, className: fieldClass, defaultValue: f.defaultValue };
  return (
    <div className={cn(f.full && "sm:col-span-2")}>
      <label htmlFor={id} className="text-sm font-medium">
        {f.label} {f.required ? <span className="text-copper" aria-hidden>*</span> : <span className="text-xs text-muted-foreground">(optional)</span>}
      </label>
      {f.options ? (
        <select {...common} defaultValue={f.defaultValue ?? ""}>
          <option value="" disabled>Select…</option>
          {f.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : f.textarea ? (
        <textarea {...common} rows={5} placeholder={f.placeholder} />
      ) : (
        <input {...common} type={f.type ?? "text"} placeholder={f.placeholder} autoComplete={f.autoComplete} />
      )}
      {f.hint && <p id={`${id}-hint`} className="mt-1 text-xs text-muted-foreground">{f.hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(fields: FieldDef[], data: FormData) {
  const errs: Record<string, string> = {};
  for (const f of fields) {
    const v = String(data.get(f.name) ?? "").trim();
    if (f.type === "checkbox") { if (f.required && !data.get(f.name)) errs[f.name] = "Please confirm to continue."; continue; }
    if (!v) { if (f.required) errs[f.name] = `Please enter ${f.label.toLowerCase()}.`; continue; }
    if (f.type === "email" && !emailRe.test(v)) errs[f.name] = "Please enter a valid email address.";
    else if (f.pattern && !f.pattern.test(v)) errs[f.name] = f.patternMsg ?? "Please check this value.";
  }
  return errs;
}

export function useValidatedForm(fields: FieldDef[]) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(fields, new FormData(e.currentTarget));
    setErrors(errs);
    if (Object.keys(errs).length) {
      setDone(false);
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setDone(true);
  };
  return { errors, done, onSubmit, reset: () => setDone(false) };
}

export function ErrorSummary({ errors }: { errors: Record<string, string> }) {
  const n = Object.keys(errors).length;
  if (!n) return null;
  return <p role="alert" className="mb-6 border-l-2 border-destructive bg-destructive/5 px-4 py-3 text-sm text-destructive">Please correct {n} field{n > 1 ? "s" : ""} highlighted below.</p>;
}

// Shown on a valid submit. Never claims data was sent — no backend is connected yet.
export function NotSentNotice({ what }: { what: string }) {
  return (
    <div role="status" className="border border-border bg-card p-6 shadow-card">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
        <div className="text-sm leading-relaxed">
          <p className="font-semibold text-teal">Your {what} is complete — but it has not been sent.</p>
          <p className="mt-2 text-muted-foreground">
            Online submission is not yet connected, so nothing has been stored or submitted. Please contact the chapter at{" "}
            <a className="text-teal underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or on WhatsApp{" "}
            <a className="text-teal underline" href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer">{site.contact.whatsappDisplay}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function FieldGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border pt-6">
      <legend className="pr-3 font-serif text-2xl text-teal">{title}</legend>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function SimpleForm({ fields, submitLabel, what, consent }: { fields: FieldDef[]; submitLabel: string; what: string; consent?: string }) {
  const all = consent ? [...fields, { name: "consent", label: consent, type: "checkbox", required: true }] : fields;
  const { errors, done, onSubmit } = useValidatedForm(all);
  return (
    <form noValidate onSubmit={onSubmit} className="bg-card p-6 shadow-card md:p-10">
      <ErrorSummary errors={errors} />
      <div className="grid gap-5 sm:grid-cols-2">{fields.map((f) => <Field key={f.name} f={f} error={errors[f.name]} />)}</div>
      {consent && <ConsentBox name="consent" label={consent} error={errors["consent"]} />}
      <button type="submit" className="mt-8 inline-flex h-11 items-center rounded-sm bg-copper px-6 text-sm tracking-wide text-accent-foreground hover:bg-copper/90">{submitLabel}</button>
      {done && <div className="mt-6"><NotSentNotice what={what} /></div>}
    </form>
  );
}

export function ConsentBox({ name, label, error }: { name: string; label: ReactNode; error?: string | undefined }) {
  return (
    <div className="mt-6">
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} className="mt-1 h-4 w-4 accent-[var(--copper)]" />
        <span>{label} <span className="text-copper" aria-hidden>*</span></span>
      </label>
      {error && <p id={`${name}-err`} className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
