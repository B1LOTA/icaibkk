import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { homepageHeroSlides as heroSlides } from "@/content/data";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const stop = () => { if (preference.matches) setPlaying(false); };
    preference.addEventListener("change", stop);
    return () => preference.removeEventListener("change", stop);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 7000);
    return () => window.clearInterval(timer);
  }, [playing]);
  const go = (direction: number) => {
    setPlaying(false);
    setIndex((i) => (i + direction + heroSlides.length) % heroSlides.length);
  };
  return (
    <section aria-label="Chapter highlights" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-teal-deep text-primary-foreground">
      {heroSlides.map((slide, i) => (
        <img key={slide.src} src={slide.src} alt={i === index ? slide.alt : ""} aria-hidden={i !== index}
          width={slide.w} height={slide.h} loading={i === 0 || i === index ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "low"}
          className={cn("absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[1800ms] ease-in-out motion-reduce:transition-none", i === index ? "opacity-100" : "opacity-0")} />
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
          <p className="min-w-0 text-primary-foreground/70 sm:truncate" aria-live="polite">{heroSlides[index]?.caption}</p>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={() => go(-1)} aria-label="Previous slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 hover:border-copper"><ChevronLeft className="h-4 w-4" /></button>
            <span className="min-w-12 text-center tabular-nums" aria-label="Slide position">{index + 1} / {heroSlides.length}</span>
            <button onClick={() => go(1)} aria-label="Next slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 hover:border-copper"><ChevronRight className="h-4 w-4" /></button>
            <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Resume slideshow"} className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 hover:border-copper">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
