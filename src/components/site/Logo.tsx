import { site } from "@/config/site";
import { cn } from "@/lib/utils";

// Replaceable logo mark. Swap this SVG for the final brand asset.
export function Logo({ className, light = true }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" fill="none" stroke="var(--copper)" strokeWidth="1.5" />
        <text x="20" y="28" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="24" fill="currentColor">
          {site.monogram}
        </text>
      </svg>
      <span className={cn("font-serif text-xl leading-none tracking-wide", light ? "text-primary-foreground" : "text-teal")}>
        {site.name}
      </span>
    </span>
  );
}
