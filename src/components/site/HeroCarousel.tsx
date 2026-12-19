import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { images } from "@/content/data";

export function HeroCarousel() {
  return (
    <section aria-label="Chapter highlights" className="relative isolate overflow-hidden bg-teal-deep text-primary-foreground">
      <img src={images.bangkok.src} alt={images.bangkok.alt} width={images.bangkok.w} height={images.bangkok.h}
        fetchPriority="high" style={{ objectPosition: "30% 60%" }}
        className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="container-page flex min-h-[80vh] flex-col justify-center pb-36 pt-16 sm:py-24">
        <p className="eyebrow">Thai (Bangkok) Chapter of ICAI</p>
        <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] break-words sm:text-5xl md:text-7xl">
          Connecting Chartered Accountants <em className="text-copper">in Thailand</em>
        </h1>
        <p className="mt-6 max-w-xl text-base sm:mt-8 sm:text-lg leading-relaxed text-primary-foreground/85">
          A professional platform for knowledge sharing, networking, continuing professional development, and community among ICAI members in Thailand.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild variant="copper" size="lg"><Link to="/membership/register">Register Now</Link></Button>
          <Button asChild variant="outlineLight" size="lg" className="rounded-sm"><Link to="/events">Explore Upcoming Events</Link></Button>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-page flex flex-col items-start gap-2 pb-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-6">
          <p className="min-w-0 text-primary-foreground/70 sm:truncate">Bangkok, Thailand</p>
        </div>
      </div>
    </section>
  );
}
