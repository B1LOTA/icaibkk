import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, X } from "lucide-react";
import { nav, site, type NavItem } from "@/config/site";
import { Logo } from "./Logo";
import { BangkokClock } from "./BangkokClock";
import { NavLink } from "./NavLink";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "./icons";

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);
  const id = `menu-${item.to.replace(/\W/g, "")}`;
  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => { if (e.key === "Escape") { setOpen(false); (ref.current?.querySelector("button") as HTMLButtonElement)?.focus(); } }}
      onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1 py-2 text-sm text-primary-foreground/85 hover:text-primary-foreground">
        {item.label} <ChevronDown className={`h-3.5 w-3.5 text-copper transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul id={id} className="absolute left-0 top-full z-50 min-w-64 border-t-2 border-copper bg-card py-2 text-card-foreground shadow-card">
          {item.children!.map((c) => (
            <li key={c.label}>
              <NavLink to={c.to} search={c.search} onClick={() => setOpen(false)} className="block px-5 py-2 text-sm hover:bg-ivory hover:text-teal focus:bg-ivory">
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-indigo text-secondary-foreground">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${site.contact.whatsappDisplay}`} className="inline-flex items-center gap-1.5 hover:text-copper">
              <WhatsAppIcon className="h-3.5 w-3.5 text-copper" /> {site.contact.whatsappDisplay}
            </a>
            <a href={`mailto:${site.contact.email}`} aria-label={`Email ${site.contact.email}`} className="inline-flex items-center gap-1.5 hover:text-copper">
              <Mail className="h-3.5 w-3.5 text-copper" aria-hidden /> {site.contact.email}
            </a>
          </div>
          <BangkokClock className="hidden text-secondary-foreground/80 md:inline" />
        </div>
      </div>
      <div className="border-b border-primary-foreground/10 bg-teal text-primary-foreground">
        <div className="container-page flex h-20 items-center justify-between gap-4 md:h-24">
          <Link to="/" aria-label={`${site.name} — home`} className="min-w-0">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="outlineLight" size="sm" className="hidden rounded-sm lg:inline-flex">
              <Link to="/membership/renew">Renew Membership 2026</Link>
            </Button>
            <Button asChild variant="copper" size="sm" className="hidden rounded-sm sm:inline-flex">
              <Link to="/membership/register">Register Now</Link>
            </Button>
            <button className="inline-flex h-10 w-10 items-center justify-center xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav aria-label="Main" className="hidden border-t border-primary-foreground/10 xl:block">
          <ul className="container-page flex h-12 items-center gap-7">
            {nav.map((item) => item.children ? <Dropdown key={item.label} item={item} /> : (
              <li key={item.label}>
                <NavLink to={item.to} className="py-2 text-sm text-primary-foreground/85 hover:text-primary-foreground" activeProps={{ className: "text-primary-foreground border-b border-copper" }}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="max-h-[75vh] overflow-y-auto border-t border-primary-foreground/10 xl:hidden">
            <ul className="container-page flex flex-col py-4">
              {nav.map((item) => (
                <li key={item.label} className="border-b border-primary-foreground/10">
                  {item.children ? (
                    <>
                      <button type="button" aria-expanded={expanded === item.label} onClick={() => setExpanded(expanded === item.label ? null : item.label)} className="flex w-full items-center justify-between py-3 font-serif text-xl">
                        {item.label} <ChevronDown className={`h-4 w-4 text-copper transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                      </button>
                      {expanded === item.label && (
                        <ul className="pb-3 pl-4">
                          {item.children.map((c) => (
                            <li key={c.label}><NavLink to={c.to} search={c.search} onClick={() => setOpen(false)} className="block py-2 text-sm text-primary-foreground/80">{c.label}</NavLink></li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink to={item.to} onClick={() => setOpen(false)} className="block py-3 font-serif text-xl" activeProps={{ className: "text-copper" }}>{item.label}</NavLink>
                  )}
                </li>
              ))}
              <li className="grid gap-3 pt-4 sm:grid-cols-2">
                <Button asChild variant="copper" className="w-full rounded-sm"><Link to="/membership/register" onClick={() => setOpen(false)}>Register Now</Link></Button>
                <Button asChild variant="outlineLight" className="w-full rounded-sm"><Link to="/membership/renew" onClick={() => setOpen(false)}>Renew Membership 2026</Link></Button>
              </li>
              <li className="pt-4 text-xs"><BangkokClock className="text-primary-foreground/75" /></li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
