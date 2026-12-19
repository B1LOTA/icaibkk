// Centralised chapter content. Items marked `placeholder` must be replaced with
// chapter-approved information before going live.
import { BookOpen, CalendarHeart, GraduationCap, Handshake, Library, Users } from "lucide-react";
import bangkokImg from "@/assets/hero-bangkok.jpg";
import eventAsset0 from "@/assets/ai-workshop-photos.jpg.asset.json";
import eventAsset1 from "@/assets/ai-workshop-flyer.jpg.asset.json";
import eventAsset2 from "@/assets/bollywood-photos.jpg.asset.json";
import eventAsset3 from "@/assets/bollywood-flyer.jpg.asset.json";
import eventAsset4 from "@/assets/inheritance-flyer.jpg.asset.json";
import eventAsset5 from "@/assets/diwali-photos.jpg.asset.json";
import eventAsset6 from "@/assets/diwali-flyer.jpg.asset.json";
import eventAsset7 from "@/assets/insurance-photos.jpg.asset.json";
import eventAsset8 from "@/assets/insurance-flyer.jpg.asset.json";


export const images = {
  bangkok: { src: bangkokImg, w: 1920, h: 1088, alt: "Bangkok skyline at dusk across the Chao Phraya River" },
};

export type EventImage = { src: string; w: number; h: number; alt: string; caption: string };

export const heroSlides: EventImage[] = [
  { src: eventAsset0.url, w: 1024, h: 611, alt: "Curious About AI Beyond ChatGPT — event photographs", caption: "Curious About AI Beyond ChatGPT — Event photographs" },
  { src: eventAsset1.url, w: 723, h: 1024, alt: "Curious About AI Beyond ChatGPT — official event flyer", caption: "Curious About AI Beyond ChatGPT — Official event flyer" },
  { src: eventAsset2.url, w: 1024, h: 579, alt: "Bollywood Jamming — event photographs", caption: "Bollywood Jamming — Event photographs" },
  { src: eventAsset3.url, w: 723, h: 1024, alt: "Bollywood Jamming — official event flyer", caption: "Bollywood Jamming — Official event flyer" },
  { src: eventAsset4.url, w: 723, h: 1024, alt: "Inheritance and Succession Planning — official event flyer", caption: "Inheritance and Succession Planning — Official event flyer" },
  { src: eventAsset5.url, w: 1024, h: 575, alt: "Diwali Dhoom 2024 — event photographs", caption: "Diwali Dhoom 2024 — Event photographs" },
  { src: eventAsset6.url, w: 1024, h: 726, alt: "Diwali Dhoom 2024 — official event flyer", caption: "Diwali Dhoom 2024 — Official event flyer" },
  { src: eventAsset7.url, w: 1024, h: 830, alt: "Navigating Risk with Insurance Strategies — event photographs", caption: "Navigating Risk with Insurance Strategies — Event photographs" },
  { src: eventAsset8.url, w: 731, h: 1024, alt: "Navigating Risk with Insurance Strategies — official event flyer", caption: "Navigating Risk with Insurance Strategies — Official event flyer" },
];

// Keep the event image indices unchanged; the homepage has its own opening slide.
export const homepageHeroSlides: EventImage[] = [
  { ...images.bangkok, caption: images.bangkok.alt },
  ...heroSlides,
];

export const benefits = [
  { icon: Users, title: "Professional networking", text: "Meet fellow Chartered Accountants and finance professionals working across Thailand." },
  { icon: BookOpen, title: "Knowledge sharing", text: "Exchange practical insight on accounting, tax, audit and business developments." },
  { icon: GraduationCap, title: "Continuing professional development", text: "Take part in learning sessions designed to keep your expertise current." },
  { icon: CalendarHeart, title: "Community events", text: "Join social and cultural gatherings that bring members and families together." },
  { icon: Handshake, title: "Professional connections", text: "Build relationships with peers, mentors and organisations in the region." },
  { icon: Library, title: "Chapter programs & resources", text: "Access chapter programs, publications and resources as they become available." },
];

export type EventCategory = "Professional Development" | "Technical Seminar" | "Networking" | "Social";
export type EventItem = {
  slug: string; title: string; date: string; time: string; location: string; format: "In person" | "Online" | "Hybrid";
  category: EventCategory; summary: string; body: string[];
  flyer?: EventImage | undefined; photographs?: EventImage[] | undefined;
};

// Events from the chapter's Annual Chapter Activity & Event Handout (FY 2024–25 and FY 2025–26).
// Only facts stated in the handout are recorded; an empty time or location means the handout gives none.
export const events: EventItem[] = [
  {
    flyer: heroSlides[8], photographs: heroSlides.slice(7, 8),
    slug: "navigating-risk-insurance-strategies-chaz", title: "Navigating Risk with Insurance Strategies (by CHAZ)", date: "2024-08-06", time: "6:30 PM Onwards (Followed by Dinner)", location: "ITCC, No. 13, Sathorn Soi 1, Sathorn, Bangkok", format: "In person", category: "Professional Development",
    summary: "Navigating Risk with Insurance Strategies, co-sponsored by CHAZ.",
    body: [
      "Navigating Risk with Insurance Strategies (Co-Sponsored by CHAZ).",
      "Date: 6 August 2024. Time: 6:30 PM Onwards (Followed by Dinner). Venue: ITCC, No. 13, Sathorn Soi 1, Sathorn, Bangkok.",
    ],
  },
  {
    flyer: heroSlides[6], photographs: heroSlides.slice(5, 6),
    slug: "diwali-dhoom-2024", title: "Diwali Dhoom 2024 — Chapter Festive Celebration", date: "2024-10-06", time: "11:30 AM – 3:30 PM", location: "Amari Bangkok, Pratunam", format: "In person", category: "Social",
    summary: "Diwali Dhoom 2024 — Chapter Festive Celebration.",
    body: [
      "Diwali Dhoom 2024 — Chapter Festive Celebration.",
      "Date: 6 October 2024 (Sunday). Time: 11:30 AM – 3:30 PM. Venue: Amari Bangkok, Pratunam.",
    ],
  },
  {
    slug: "ai-knowledge-session-2024", title: "Artificial Intelligence (AI) Knowledge Session", date: "2024-11-23", time: "", location: "", format: "In person", category: "Technical Seminar",
    summary: "Artificial Intelligence (AI) Knowledge Session — Continuing Professional Education (CPE) & Technology Session.",
    body: [
      "Artificial Intelligence (AI) Knowledge Session.",
      "Date: 23 November 2024. Category: Continuing Professional Education (CPE) & Technology Session.",
      "Focus Area: Practical applications of Artificial Intelligence in accounting, audit, finance, and business workflows.",
      "Audience: ICAI Thailand (Bangkok) Chapter members and finance professionals.",
    ],
  },
  {
    slug: "taxation-regulatory-update-2025", title: "Taxation & Regulatory Update Session", date: "2025-02-17", time: "", location: "", format: "In person", category: "Technical Seminar",
    summary: "Taxation & Regulatory Update Session — Technical & Regulatory Knowledge Session.",
    body: [
      "Taxation & Regulatory Update Session.",
      "Date: 17 February 2025. Category: Technical & Regulatory Knowledge Session.",
      "Focus Area: Key direct and international tax updates, regulatory developments, and compliance insights.",
      "Audience: ICAI Thailand (Bangkok) Chapter members and corporate finance leaders.",
    ],
  },
  {
    slug: "funminton-2025", title: "Funminton — Chapter Sports & Fellowship Event", date: "2025-07-24", time: "", location: "", format: "In person", category: "Social",
    summary: "Funminton — Chapter Sports & Fellowship Event.",
    body: [
      "Funminton — Chapter Sports & Fellowship Event.",
      "Date: 24 July 2025. Category: Sports, Wellness & Member Networking.",
      "Focus Area: Friendly badminton matches, active wellness, and informal fellowship among chapter members.",
      "Audience: ICAI Thailand (Bangkok) Chapter members and families.",
    ],
  },
  {
    flyer: heroSlides[4],
    slug: "inheritance-succession-planning-2026", title: "Inheritance and Succession Planning (India – Thailand Perspectives)", date: "2026-02-17", time: "6:00 PM Onwards (Followed by Dinner)", location: "ITCC, Sathorn, Bangkok", format: "In person", category: "Technical Seminar",
    summary: "Inheritance and Succession Planning (India – Thailand Perspectives).",
    body: [
      "Inheritance and Succession Planning (India – Thailand Perspectives).",
      "Date: 17 February 2026. Time: 6:00 PM Onwards (Followed by Dinner). Venue: ITCC, Sathorn, Bangkok.",
      "Co-Organizers: ICAI Bangkok Chapter & India-Thai Chamber of Commerce (ITCC).",
      "Speakers: Shabnam Shaikh (Partner, Khaitan & Co. India) & Nopporn Charoenkitraj (Partner, Baker & McKenzie Ltd).",
      "Key Topics: Indian legal, tax & FEMA rules; cross-border wealth & trust structuring; Thai inheritance considerations.",
    ],
  },
  {
    flyer: heroSlides[3], photographs: heroSlides.slice(2, 3),
    slug: "bollywood-jamming-2026", title: "Bollywood Jamming — Musical Evening with Family", date: "2026-05-16", time: "5:00 – 8:00 PM", location: "Jashn Bangkok, Level B, President Tower Arcade, Phloen Chit Rd", format: "In person", category: "Social",
    summary: "Bollywood Jamming — Musical Evening with Family.",
    body: [
      "Bollywood Jamming — Musical Evening with Family.",
      "Date: 16 May 2026. Time: 5:00 – 8:00 PM. Venue: Jashn Bangkok, Level B, President Tower Arcade, Phloen Chit Rd.",
    ],
  },
  {
    flyer: heroSlides[1], photographs: heroSlides.slice(0, 1),
    slug: "hands-on-ai-workshop-2026", title: "Curious About AI Beyond ChatGPT? — Hands-on AI Workshop", date: "2026-06-06", time: "9:30 AM – 12:30 PM", location: "ITCC, Sathorn, Bangkok", format: "In person", category: "Professional Development",
    summary: "Curious About AI Beyond ChatGPT? — Hands-on AI Workshop.",
    body: [
      "Curious About AI Beyond ChatGPT? — Hands-on AI Workshop.",
      "Date: 6 June 2026 (Saturday). Time: 9:30 AM – 12:30 PM. Venue: ITCC, Sathorn, Bangkok.",
    ],
  },
];
export const eventCategories: EventCategory[] = ["Professional Development", "Technical Seminar", "Networking", "Social"];

export type ArticleCategory = "News" | "Announcements" | "Newsletters" | "Event Highlights";
export type Article = { slug: string; title: string; date: string; category: ArticleCategory; excerpt: string; body: string[] };
// PLACEHOLDER articles — replace with approved chapter news.
export const articles: Article[] = [
  { slug: "website-launch", title: "Welcome to the chapter's new website", date: "2026-10-14", category: "Announcements", excerpt: "A new home for chapter news, events and membership information.", body: ["The chapter's website brings together news, events, membership and resources in one place.", "Content will be expanded as approved material becomes available."] },
  { slug: "membership-renewals-2026", title: "Membership renewals for 2026", date: "2026-10-10", category: "News", excerpt: "Renewal details will be published once confirmed by the chapter.", body: ["Renewal instructions, fees and payment details will be shared once approved by the Managing Committee.", "For questions in the meantime, please contact the chapter by email or WhatsApp."] },
  { slug: "newsletter-placeholder", title: "Chapter newsletter — coming soon", date: "2026-10-01", category: "Newsletters", excerpt: "Newsletter issues will be published here when available.", body: ["Newsletter issues will be added once approved by the chapter."] },
];

export type Person = { name: string; role: string; group: "Managing" | "Advisory" | "Past" };
// PLACEHOLDER — no names are invented. Replace with approved profiles.
export const people: Person[] = [
  { name: "Name to be confirmed", role: "Chairperson", group: "Managing" },
  { name: "Name to be confirmed", role: "Vice Chairperson", group: "Managing" },
  { name: "Name to be confirmed", role: "Secretary", group: "Managing" },
  { name: "Name to be confirmed", role: "Treasurer", group: "Managing" },
  { name: "Name to be confirmed", role: "Committee Member", group: "Managing" },
  { name: "Name to be confirmed", role: "Committee Member", group: "Managing" },
  { name: "Name to be confirmed", role: "Advisor", group: "Advisory" },
  { name: "Name to be confirmed", role: "Advisor", group: "Advisory" },
  { name: "Name to be confirmed", role: "Past Chairperson", group: "Past" },
];

export type Section = {
  slug: string; label: string; title: string; intro: string; body: string[];
  placeholder?: boolean; people?: Person["group"]; external?: { href: string; label: string };
};

export const chapterSections: Section[] = [
  { slug: "about", label: "About the Chapter", title: "About the Chapter", intro: "A community for ICAI members living and working in Thailand.", body: ["The Thai (Bangkok) Chapter of ICAI brings together Chartered Accountants and members of the Institute of Chartered Accountants of India who live or work in Thailand.", "The chapter aims to offer a platform for networking, knowledge sharing, continuing professional development and community among its members.", "Details of the chapter's history and formal status will be added once supplied and approved by the chapter."] },
  { slug: "mission-vision", label: "Mission & Vision", title: "Mission & Vision", intro: "Draft wording to be approved by the Managing Committee.", placeholder: true, body: ["Mission (draft): To connect ICAI members in Thailand and support their professional growth through learning, networking and community.", "Vision (draft): A trusted, welcoming professional community for Chartered Accountants in Thailand."] },
  { slug: "chairpersons-message", label: "Chairperson's Message", title: "Chairperson's Message", intro: "A message from the Chairperson will appear here.", placeholder: true, body: ["The Chairperson's message will be published once provided by the chapter."] },
  { slug: "managing-committee", label: "Managing Committee", title: "Managing Committee", intro: "Profiles will be added once names, titles and photographs are approved.", people: "Managing", body: [] },
  { slug: "advisory-committee", label: "Advisory Committee", title: "Advisory Committee", intro: "Shown if applicable to the chapter.", people: "Advisory", body: [] },
  { slug: "past-chairpersons", label: "Past Chairpersons", title: "Past Chairpersons", intro: "Shown if applicable to the chapter.", people: "Past", body: [] },
  { slug: "icai-india", label: "ICAI India Overview", title: "ICAI India Overview", intro: "The Institute of Chartered Accountants of India.", body: ["The Institute of Chartered Accountants of India (ICAI) is a statutory body established under the Chartered Accountants Act, 1949, to regulate the profession of Chartered Accountancy in India.", "For official information on the Institute, its members and its standards, please visit the ICAI website."], external: { href: "https://www.icai.org/", label: "Visit icai.org" } },
  { slug: "policies", label: "Policies & Documents", title: "Policies & Documents", intro: "Approved chapter policies and documents will be listed here.", placeholder: true, body: ["No documents have been published yet."] },
];

export const membershipSections: Section[] = [
  { slug: "benefits", label: "Membership Benefits", title: "Membership Benefits", intro: "What membership of the chapter offers.", body: [] },
  { slug: "types", label: "Types of Membership", title: "Types of Membership", intro: "Membership categories will be confirmed by the chapter.", placeholder: true, body: ["Membership categories, eligibility and any fees will be published here once approved by the Managing Committee. No fees are shown until then."] },
  { slug: "brochure", label: "Membership Brochure", title: "Membership Brochure", intro: "A downloadable brochure will be available here.", placeholder: true, body: ["The membership brochure will be added once approved."] },
  { slug: "feedback", label: "Member Feedback", title: "Member Feedback", intro: "We welcome your suggestions.", body: ["Share your feedback on chapter events, programs and services by email or WhatsApp. An online feedback form can be added once a secure backend is connected."] },
  { slug: "volunteering", label: "Volunteering", title: "Volunteering", intro: "Help shape the chapter's activities.", body: ["Members interested in supporting events, programs or communications are welcome to get in touch with the chapter."] },
];

export const mediaSections: Section[] = [
  { slug: "news", label: "News & Announcements", title: "News & Announcements", intro: "Chapter news and notices.", body: [] },
  { slug: "gallery", label: "Photo Gallery", title: "Photo Gallery", intro: "Photographs from chapter activities.", body: [] },
  { slug: "newsletters", label: "Newsletters", title: "Newsletters", intro: "Chapter newsletter issues.", placeholder: true, body: ["Newsletter issues will be published here once available."] },
  { slug: "publications", label: "Publications & Downloads", title: "Publications & Downloads", intro: "Resources and documents for members.", placeholder: true, body: ["Approved publications and downloads will be listed here."] },
  { slug: "highlights", label: "Event Highlights", title: "Event Highlights", intro: "Highlights from past chapter events.", placeholder: true, body: ["Highlights will be added with approved photographs after events take place."] },
];

// Membership collections exactly as stated in the chapter's handout.
export const membershipFigures = [
  { year: "FY 2024–25", members: 64, amount: "THB 128,000" },
  { year: "FY 2025–26", members: 16, amount: "THB 32,000" },
];
export const membershipFiguresNote = "Figures represent annual membership collections recorded separately for each financial year.";

export type Program = { slug: string; title: string; category: string; summary: string; body: string[] };
// PLACEHOLDER program areas — confirm with the chapter.
export const programs: Program[] = [
  { slug: "professional-development", title: "Professional Development", category: "Professional development", summary: "Learning sessions to support members' continuing professional development.", body: ["Program details, schedules and any CPE eligibility will be published once confirmed by the chapter."] },
  { slug: "technical-seminars", title: "Technical Seminars", category: "Technical seminars", summary: "Briefings on accounting, audit, tax and regulatory topics.", body: ["Seminar topics will be announced by the chapter."] },
  { slug: "knowledge-sharing", title: "Knowledge Sharing", category: "Knowledge sharing", summary: "Member-led discussions and study circles.", body: ["Format and frequency will be confirmed by the chapter."] },
  { slug: "networking", title: "Networking", category: "Networking", summary: "Opportunities to meet peers across industries in Thailand.", body: ["Networking events will be listed on the Events page."] },
  { slug: "community-activities", title: "Community Activities", category: "Community activities", summary: "Social and cultural gatherings for members and families.", body: ["Activities will be announced by the chapter."] },
];

// Configurable sponsorship tiers — placeholders until approved.
export const sponsorshipTiers = [
  { name: "Tier to be confirmed", text: "Benefits and contribution levels will be published once approved." },
  { name: "Tier to be confirmed", text: "Benefits and contribution levels will be published once approved." },
  { name: "Event sponsorship", text: "Support an individual event. Details to be agreed with the chapter." },
];
export const sponsorshipBenefits = [
  "Visibility among Chartered Accountants and finance professionals in Thailand",
  "Association with professional development and community initiatives",
  "Opportunities to engage with members at chapter events",
];

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
}
export const todayBangkok = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Bangkok" });
export const isUpcoming = (e: EventItem) => e.date >= todayBangkok();

export const memberNav = [{ slug: "register", label: "Register Now" }, { slug: "renew", label: "Renew Membership 2026" }, ...membershipSections];
