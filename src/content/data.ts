// Centralised chapter content. Items marked `placeholder` or `illustrative`
// must be replaced with chapter-approved information before going live.
import { BookOpen, CalendarHeart, GraduationCap, Handshake, Library, Users } from "lucide-react";
import bangkokImg from "@/assets/hero-bangkok.jpg";
import networkingImg from "@/assets/hero-networking.jpg";
import conferenceImg from "@/assets/hero-conference.jpg";
import membersAsset from "@/assets/chapter-members.jpg.asset.json";

export const images = {
  members: { src: membersAsset.url, w: 692, h: 443, alt: "Members of the Thai (Bangkok) Chapter of ICAI" },
  bangkok: { src: bangkokImg, w: 1920, h: 1088, alt: "Bangkok skyline at dusk across the Chao Phraya River" },
  networking: { src: networkingImg, w: 1920, h: 1088, alt: "Illustrative image: professionals networking at an evening reception" },
  conference: { src: conferenceImg, w: 1920, h: 1088, alt: "Illustrative image: panel discussion at a professional seminar" },
};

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
  category: EventCategory; summary: string; body: string[]; image: keyof typeof images;
};

// ILLUSTRATIVE sample events — not confirmed. Replace with chapter-approved events.
export const events: EventItem[] = [
  { slug: "sample-cpd-session", title: "Sample CPD Learning Session", date: "2026-11-21", time: "18:30 – 20:30 ICT", location: "Bangkok — venue to be confirmed", format: "In person", category: "Professional Development", image: "conference", summary: "An illustrative example of how a continuing professional development session will appear.", body: ["This is a sample listing used to demonstrate the events layout.", "Topic, speakers, CPE eligibility and registration details will be published only once confirmed by the chapter."] },
  { slug: "sample-technical-webinar", title: "Sample Technical Update Webinar", date: "2026-12-05", time: "12:00 – 13:00 ICT", location: "Online", format: "Online", category: "Technical Seminar", image: "bangkok", summary: "An illustrative online technical briefing listing.", body: ["This is a sample listing used to demonstrate the events layout.", "Details will be announced by the chapter."] },
  { slug: "sample-members-networking-evening", title: "Sample Members' Networking Evening", date: "2026-12-12", time: "19:00 – 21:30 ICT", location: "Bangkok — venue to be confirmed", format: "In person", category: "Networking", image: "networking", summary: "An illustrative networking evening listing for members and guests.", body: ["This is a sample listing used to demonstrate the events layout.", "Date, venue and registration will be confirmed by the chapter."] },
  { slug: "sample-community-gathering", title: "Sample Community Gathering", date: "2026-08-30", time: "17:00 – 20:00 ICT", location: "Bangkok", format: "In person", category: "Social", image: "networking", summary: "An illustrative past event listing.", body: ["This sample shows how past events will be archived.", "Approved photographs and highlights can be added here."] },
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

export const gallery = [
  { ...images.members, caption: "Members of the Thai (Bangkok) Chapter of ICAI" },
];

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
