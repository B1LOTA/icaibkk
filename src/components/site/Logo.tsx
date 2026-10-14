import logoAsset from "@/assets/icai-logo.jpg.asset.json";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

// Official ICAI logo — shown unmodified on a white disc so its artwork stays intact.
export function Logo({ className, size = "md", showName = true }: { className?: string; size?: "sm" | "md"; showName?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span className={cn("shrink-0 overflow-hidden rounded-full bg-card", size === "md" ? "h-14 w-14 md:h-16 md:w-16" : "h-12 w-12")}>
        <img src={logoAsset.url} alt="ICAI logo" width={200} height={200} className="h-full w-full object-contain" />
      </span>
      {showName && (
        <span className="font-serif text-lg leading-tight md:text-xl">
          {site.name}
        </span>
      )}
    </span>
  );
}
