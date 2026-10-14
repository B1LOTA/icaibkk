import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "@/content/data";
import { cn } from "@/lib/utils";

const slides = [
  { ...images.members, pos: "50% 35%", caption: "Members of the Thai (Bangkok) Chapter of ICAI" },
  { ...images.bangkok, pos: "30% 60%", caption: "Bangkok, Thailand" },
  { ...images.networking, pos: "60% 40%", caption: "Illustrative image" },
  { ...images.conference, pos: "50% 50%", caption: "Illustrative image" },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((n) => (n + 1) % slides.length), 7000);
    return () => clearTimeout(id);
  }, [i, paused]);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <section aria-roledescription="carousel" aria-label="Chapter highlights" className="relative isolate overflow-hidden bg-teal-deep text-primary-foreground">
      {slides.map((s, idx) => (
        <img key={idx} src={s.src} alt={idx === i ? s.alt : ""} aria-hidden={idx !== i} width={s.w} height={s.h}
          loading={idx === 0 ? "eager" : "lazy"} fetchPriority={idx === 0 ? "high" : "auto"}
          style={{ objectPosition: s.pos }}
          className={cn("absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out motion-reduce:transition-none", idx === i ? "opacity-100" : "opacity-0")} />
      ))}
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
          <p className="min-w-0 text-primary-foreground/70 sm:truncate" aria-live="polite">{slides[i]?.caption}</p>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => go(-1)} aria-label="Previous slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 hover:border-copper"><ChevronLeft className="h-4 w-4" /></button>
            <div className="flex gap-1.5 px-1">
              {slides.map((_, idx) => (
                <button key={idx} onClick={() => setI(idx)} aria-label={`Go to slide ${idx + 1}`} aria-current={idx === i}
                  className={cn("h-1.5 rounded-full transition-all", idx === i ? "w-6 bg-copper" : "w-1.5 bg-primary-foreground/50")} />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 hover:border-copper"><ChevronRight className="h-4 w-4" /></button>
            <button onClick={() => setPaused((p) => !p)} aria-label={paused ? "Resume slideshow" : "Pause slideshow"} className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 hover:border-copper">
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
