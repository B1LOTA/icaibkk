import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SubPageLayout } from "@/components/site/blocks";
import { ConsentBox, ErrorSummary, Field, FieldGroup, NotSentNotice, useValidatedForm, type FieldDef } from "@/components/site/form";
import { memberNav } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/membership/register")({
  head: () => seo("Register Now", "Register your interest in membership of the Thai (Bangkok) Chapter of ICAI."),
  component: Register,
});

const thPhone = /^\+66\s?\d[\d\s]{7,11}$/;
const year = new Date().getFullYear();

const groups: { title: string; fields: FieldDef[] }[] = [
  { title: "Membership details", fields: [
    { name: "icaiNo", label: "ICAI membership number", required: true, pattern: /^\d{5,7}$/, patternMsg: "Enter your 5–7 digit ICAI membership number.", hint: "Digits only." },
    { name: "passYear", label: "CA pass year", required: true, type: "number", pattern: /^(19[5-9]\d|20\d\d)$/, patternMsg: `Enter a year between 1950 and ${year}.` },
    { name: "firstName", label: "First name", required: true, autoComplete: "given-name" },
    { name: "lastName", label: "Last name", required: true, autoComplete: "family-name" },
    { name: "category", label: "Membership category", required: true, options: ["To be confirmed by the chapter"], hint: "Categories will be updated once approved." },
  ] },
  { title: "Contact details", fields: [
    { name: "mobile", label: "Mobile number", required: true, type: "tel", defaultValue: "+66 ", pattern: thPhone, patternMsg: "Use the format +66 followed by your number.", autoComplete: "tel" },
    { name: "whatsapp", label: "WhatsApp number", type: "tel", pattern: /^\+\d[\d\s]{7,14}$/, patternMsg: "Include the country code, e.g. +66." },
    { name: "email", label: "Primary email", required: true, type: "email", autoComplete: "email" },
    { name: "altEmail", label: "Alternate email", type: "email" },
    { name: "address", label: "Residential address in Thailand", textarea: true, full: true },
  ] },
  { title: "Professional details", fields: [
    { name: "company", label: "Company or organisation", autoComplete: "organization" },
    { name: "designation", label: "Designation", autoComplete: "organization-title" },
    { name: "industry", label: "Industry" },
    { name: "expertise", label: "Area of expertise" },
    { name: "qualifications", label: "Additional qualifications", full: true },
  ] },
];

function Register() {
  const consent: FieldDef = { name: "consent", label: "consent", type: "checkbox", required: true };
  const { errors, done, onSubmit } = useValidatedForm([...groups.flatMap((g) => g.fields), consent]);
  return (
    <>
      <PageHero eyebrow="Membership" title="Register Now" intro="Tell us about yourself. Fields marked * are required." />
      <SubPageLayout base="/membership" sections={memberNav} current="register">
        <form noValidate onSubmit={onSubmit} className="space-y-10 bg-card p-6 shadow-card md:p-10">
          <ErrorSummary errors={errors} />
          {groups.map((g) => (
            <FieldGroup key={g.title} title={g.title}>{g.fields.map((f) => <Field key={f.name} f={f} error={errors[f.name]} />)}</FieldGroup>
          ))}
          <div>
            <ConsentBox name="consent" error={errors["consent"]} label={<>I agree to the <Link to="/terms" className="underline">Terms of Use</Link> and <Link to="/privacy" className="underline">Privacy Policy</Link> (drafts pending chapter approval).</>} />
            <button type="submit" className="mt-8 inline-flex h-11 items-center rounded-sm bg-copper px-6 text-sm tracking-wide text-accent-foreground hover:bg-copper/90">Check & continue</button>
            {done && <div className="mt-6"><NotSentNotice what="registration" /></div>}
          </div>
        </form>
      </SubPageLayout>
    </>
  );
}
