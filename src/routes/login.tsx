import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { ErrorSummary, Field, useValidatedForm, fieldClass, type FieldDef } from "@/components/site/form";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/login")({
  head: () => seo("Member Login", "Member login for the Thai (Bangkok) Chapter of ICAI."),
  component: Login,
});

const fields: FieldDef[] = [
  { name: "icaiNo", label: "ICAI membership number", required: true, autoComplete: "username", pattern: /^\d{5,7}$/, patternMsg: "Enter your 5–7 digit membership number." },
  { name: "password", label: "Password", required: true },
];

function Login() {
  const [show, setShow] = useState(false);
  const { errors, done, onSubmit } = useValidatedForm(fields);
  return (
    <section className="bg-muted py-20">
      <div className="mx-auto w-full max-w-md px-5">
        <div className="bg-card p-8 shadow-card md:p-10">
          <div className="flex justify-center text-teal"><Logo size="sm" showName={false} /></div>
          <h1 className="mt-6 text-center text-3xl text-teal">Member login</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">{site.name}</p>
          <form noValidate onSubmit={onSubmit} className="mt-8 space-y-5">
            <ErrorSummary errors={errors} />
            <Field f={fields[0]!} error={errors["icaiNo"]} />
            <div>
              <label htmlFor="f-password" className="text-sm font-medium">Password <span className="text-copper" aria-hidden>*</span></label>
              <div className="relative">
                <input id="f-password" name="password" type={show ? "text" : "password"} autoComplete="current-password" aria-invalid={!!errors["password"]} aria-describedby={errors["password"] ? "f-password-err" : undefined} className={fieldClass + " pr-10"} />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} className="absolute right-2 top-1/2 mt-0.5 -translate-y-1/2 p-1 text-muted-foreground hover:text-teal">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors["password"] && <p id="f-password-err" className="mt-1.5 text-xs text-destructive">{errors["password"]}</p>}
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" name="remember" className="h-4 w-4 accent-[var(--copper)]" /> Remember me</label>
              <a href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Password reset request")}`} className="text-teal underline">Forgot password?</a>
            </div>
            <button type="submit" className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-teal text-sm tracking-wide text-primary-foreground hover:bg-teal/90"><Lock className="h-4 w-4" /> Log in</button>
            {done && <p role="status" className="border-l-2 border-copper bg-muted px-4 py-3 text-sm text-muted-foreground">Member accounts are not available yet, so you have not been signed in. Online login will open once secure member accounts are set up.</p>}
          </form>
          <p className="mt-8 text-center text-sm text-muted-foreground">Not a member? <Link to="/membership/register" className="text-teal underline">Register now</Link></p>
        </div>
      </div>
    </section>
  );
}
