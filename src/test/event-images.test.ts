import { describe, expect, it } from "vitest";
import { events, heroSlides, homepageHeroSlides, images } from "@/content/data";
import aiFlyer from "@/assets/ai-workshop-flyer.jpg.asset.json";
import aiPhotos from "@/assets/ai-workshop-photos.jpg.asset.json";
import bollywoodFlyer from "@/assets/bollywood-flyer.jpg.asset.json";
import bollywoodPhotos from "@/assets/bollywood-photos.jpg.asset.json";
import inheritanceFlyer from "@/assets/inheritance-flyer.jpg.asset.json";
import diwaliFlyer from "@/assets/diwali-flyer.jpg.asset.json";
import diwaliPhotos from "@/assets/diwali-photos.jpg.asset.json";
import insuranceFlyer from "@/assets/insurance-flyer.jpg.asset.json";
import insurancePhotos from "@/assets/insurance-photos.jpg.asset.json";

describe("uploaded event images", () => {
  it("opens the homepage with Bangkok followed by all nine event images", () => {
    expect(homepageHeroSlides.map((s) => s.src)).toEqual([images.bangkok.src, ...heroSlides.map((s) => s.src)]);
    expect(new Set(homepageHeroSlides.map((s) => s.src)).size).toBe(10);
  });
  it("uses exactly the nine uploads in the slideshow, without duplicates", () => {
    expect(heroSlides.map((s) => s.src)).toEqual([aiPhotos.url, aiFlyer.url, bollywoodPhotos.url, bollywoodFlyer.url, inheritanceFlyer.url, diwaliPhotos.url, diwaliFlyer.url, insurancePhotos.url, insuranceFlyer.url]);
    expect(new Set(heroSlides.map((s) => s.src)).size).toBe(9);
  });
  it.each([
    ["navigating-risk-insurance-strategies-chaz", insuranceFlyer.url, [insurancePhotos.url]],
    ["diwali-dhoom-2024", diwaliFlyer.url, [diwaliPhotos.url]],
    ["inheritance-succession-planning-2026", inheritanceFlyer.url, []],
    ["bollywood-jamming-2026", bollywoodFlyer.url, [bollywoodPhotos.url]],
    ["hands-on-ai-workshop-2026", aiFlyer.url, [aiPhotos.url]],
  ])("matches the flyer and photographs for %s", (slug, flyer, photos) => {
    const event = events.find((e) => e.slug === slug);
    expect(event?.flyer?.src).toBe(flyer);
    expect(event?.photographs?.map((p) => p.src) ?? []).toEqual(photos);
  });
  it("does not assign images to the other three events", () => {
    for (const slug of ["ai-knowledge-session-2024", "taxation-regulatory-update-2025", "funminton-2025"]) {
      const event = events.find((e) => e.slug === slug);
      expect(event).toBeDefined();
      expect(event?.flyer).toBeUndefined();
      expect(event?.photographs).toBeUndefined();
    }
  });
});
