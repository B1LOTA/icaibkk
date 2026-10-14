import { Link } from "@tanstack/react-router";
import { nav, site } from "@/config/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-teal-deep text-primary-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">{site.description}</p>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-primary-foreground/75 hover:text-primary-foreground">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/75">
            <li><a href={`mailto:${site.contact.email}`} className="hover:text-primary-foreground">{site.contact.email}</a></li>
            <li>{site.contact.phone}</li>
            <li>{site.contact.address}</li>
          </ul>
          <span className="placeholder-tag mt-4">Placeholder details</span>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-primary-foreground/55 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Independent organisation. Not affiliated with any other professional body.</p>
        </div>
        <div className="container-page pb-6 pt-4 text-center text-[0.7rem] tracking-wide text-primary-foreground/45">
          Engineered by{" "}
          <a
            href="https://thetaworks.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-copper/80 underline-offset-4 transition-colors hover:text-copper hover:underline"
          >
            Theta Works
          </a>
        </div>
      </div>
    </footer>
  );
}
