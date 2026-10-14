import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { nav, site } from "@/config/site";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      {site.announcement.enabled && (
        <div className="bg-indigo text-secondary-foreground">
          <div className="container-page flex items-center justify-center gap-3 py-2 text-xs tracking-wide">
            <span>{site.announcement.text}</span>
            <Link to={site.announcement.to} className="inline-flex items-center gap-1 text-copper underline-offset-4 hover:underline">
              {site.announcement.linkLabel} <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      )}
      <div className="border-b border-primary-foreground/10 bg-teal text-primary-foreground">
        <div className="container-page flex h-20 items-center justify-between gap-6">
          <Link to="/" aria-label={`${site.name} home`} className="text-primary-foreground">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
            {nav.slice(1).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                activeProps={{ className: "text-primary-foreground border-b border-copper pb-0.5" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild variant="copper" className="hidden sm:inline-flex rounded-sm">
              <Link to="/membership" hash="apply">Join Us</Link>
            </Button>
            <button
              className="inline-flex h-10 w-10 items-center justify-center xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-primary-foreground/10 xl:hidden">
            <ul className="container-page flex flex-col py-4">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block border-b border-primary-foreground/10 py-3 font-serif text-xl"
                    activeProps={{ className: "text-copper" }}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Button asChild variant="copper" className="w-full rounded-sm">
                  <Link to="/membership" hash="apply" onClick={() => setOpen(false)}>Join Us</Link>
                </Button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
