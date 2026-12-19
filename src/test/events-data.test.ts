import { describe, expect, it } from "vitest";

import { events, membershipFigures } from "@/content/data";

describe("chapter handout content", () => {
  it("lists exactly the eight events from the handout", () => {
    expect(events.map((e) => e.slug)).toEqual([
      "navigating-risk-insurance-strategies-chaz",
      "diwali-dhoom-2024",
      "ai-knowledge-session-2024",
      "taxation-regulatory-update-2025",
      "funminton-2025",
      "inheritance-succession-planning-2026",
      "bollywood-jamming-2026",
      "hands-on-ai-workshop-2026",
    ]);
  });

  it("labels no event as sample, illustrative, fake or unconfirmed", () => {
    expect(JSON.stringify(events)).not.toMatch(/sample|illustrative|fake|unconfirmed|to be confirmed/i);
  });

  it("shows only the membership figures stated in the handout", () => {
    expect(membershipFigures).toEqual([
      { year: "FY 2024–25", members: 64, amount: "THB 128,000" },
      { year: "FY 2025–26", members: 16, amount: "THB 32,000" },
    ]);
  });
});
