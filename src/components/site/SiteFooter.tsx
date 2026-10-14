import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { nav, site } from "@/config/site";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { WhatsAppIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="bg-teal-deep text-primary-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link to="/" aria-label={`${site.name} — home`}><Logo size="sm" /></Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">{site.description}</p>
          <ul className="mt-6 space-y-2.5 text-sm text-primary-foreground/80">
            <li><a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary-foreground"><WhatsAppIcon className="h-4 w-4 text-copper" /><span className="sr-only">WhatsApp: </span>{site.contact.whatsappDisplay}</a></li>
            <li><a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 hover:text-primary-foreground"><Mail className="h-4 w-4 text-copper" aria-hidden /><span className="sr-only">Email: </span>{site.contact.email}</a></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {nav.map((n) => <li key={n.label}><NavLink to={n.to} className="text-primary-foreground/75 hover:text-primary-foreground">{n.label}</NavLink></li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="eyebrow">Membership</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/75">
            <li><Link to="/membership/register" className="hover:text-primary-foreground">Register Now</Link></li>
            <li><Link to="/membership/renew" className="hover:text-primary-foreground">Renew Membership 2026</Link></li>
            <li><Link to="/events" className="hover:text-primary-foreground">Events</Link></li>
            <li><Link to="/media" className="hover:text-primary-foreground">Media</Link></li>
            <li><Link to="/contact" className="hover:text-primary-foreground">Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="eyebrow">Information</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/75">
            <li><Link to="/privacy" className="hover:text-primary-foreground">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary-foreground">Terms of Use</Link></li>
            <li><a href={site.icaiUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground">ICAI India official website ↗</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-primary-foreground/55 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Times shown on this site are Thailand time (ICT, UTC+7).</p>
        </div>
        <div className="container-page pb-6 pt-4 text-center text-[0.7rem] tracking-wide text-primary-foreground/45">
          Engineered by{" "}
          <a href="https://thetaworks.in/" target="_blank" rel="noopener noreferrer" className="text-copper/80 underline-offset-4 transition-colors hover:text-copper hover:underline">
            Theta Works
          </a>
        </div>
      </div>
    </footer>
  );
}
