// Centralised sample content. Everything here is PLACEHOLDER content
// to be replaced with client-approved information.
import { Award, BookOpen, Globe2, Users, GraduationCap, Briefcase } from "lucide-react";

export const benefits = [
  { icon: GraduationCap, title: "Continuing Development", text: "Structured learning programmes, workshops and masterclasses designed to keep your expertise current." },
  { icon: Globe2, title: "International Network", text: "Connect with peers across regions through chapters, roundtables and cross-border initiatives." },
  { icon: BookOpen, title: "Knowledge Library", text: "Access technical guidance, research briefings and member-only publications." },
  { icon: Users, title: "Mentoring & Community", text: "Give and receive guidance through peer mentoring and special interest groups." },
  { icon: Award, title: "Professional Recognition", text: "Demonstrate your commitment to high standards of practice and ethics." },
  { icon: Briefcase, title: "Career Support", text: "Opportunities, resources and events to support each stage of your career." },
];

export type EventCategory = "Conference" | "Webinar" | "Workshop" | "Networking";
export type EventItem = {
  slug: string; title: string; date: string; time: string; location: string;
  category: EventCategory; summary: string; body: string[];
};

export const events: EventItem[] = [
  { slug: "annual-international-forum", title: "Annual International Forum", date: "2026-11-19", time: "09:00 – 17:30", location: "Venue to be confirmed", category: "Conference", summary: "A full-day forum bringing members together to explore the future of the profession.", body: ["Join members and guest speakers for a day of keynotes, panel discussions and breakout sessions.", "Programme details and speakers will be announced closer to the date."] },
  { slug: "regulatory-update-webinar", title: "Regulatory Update Briefing", date: "2026-11-04", time: "12:00 – 13:00", location: "Online", category: "Webinar", summary: "A concise briefing on recent regulatory developments relevant to members.", body: ["An online session covering recent developments and their practical implications.", "A recording will be made available to registered members."] },
  { slug: "leadership-masterclass", title: "Leadership Masterclass", date: "2026-12-02", time: "14:00 – 17:00", location: "Venue to be confirmed", category: "Workshop", summary: "An interactive workshop on leading teams in a changing professional landscape.", body: ["A practical, small-group session focused on leadership skills.", "Places are limited to encourage discussion."] },
  { slug: "year-end-members-reception", title: "Year-End Members' Reception", date: "2026-12-10", time: "18:00 – 20:30", location: "Venue to be confirmed", category: "Networking", summary: "An evening reception to celebrate the year and connect with fellow members.", body: ["An informal evening for members and guests.", "Further details will be shared with registrants."] },
  { slug: "digital-practice-workshop", title: "Digital Practice Workshop", date: "2026-08-21", time: "10:00 – 13:00", location: "Online", category: "Workshop", summary: "Exploring practical digital tools for modern professional practice.", body: ["A hands-on online workshop.", "Session materials are available to members."] },
  { slug: "mid-year-networking-evening", title: "Mid-Year Networking Evening", date: "2026-06-18", time: "18:00 – 20:00", location: "Venue to be confirmed", category: "Networking", summary: "An evening of connection across our member community.", body: ["Members gathered to connect and exchange ideas.", "Thank you to everyone who attended."] },
  { slug: "ethics-in-practice-webinar", title: "Ethics in Practice", date: "2026-05-07", time: "12:00 – 13:00", location: "Online", category: "Webinar", summary: "Navigating ethical challenges in everyday professional work.", body: ["A discussion of real-world ethical scenarios.", "A recording is available in the members' library."] },
];

export const eventCategories: EventCategory[] = ["Conference", "Webinar", "Workshop", "Networking"];

export type ArticleCategory = "Insights" | "Announcements" | "Guidance" | "Member Stories";
export type Article = {
  slug: string; title: string; date: string; category: ArticleCategory; author: string;
  excerpt: string; body: string[]; readTime: string;
};

export const articles: Article[] = [
  { slug: "professional-standards-in-a-global-context", title: "Professional Standards in a Global Context", date: "2026-10-02", category: "Insights", author: "Editorial Team", readTime: "6 min", excerpt: "How professionals can navigate differing expectations when working across jurisdictions.", body: ["Working across borders brings opportunity — and complexity. Differing standards, expectations and cultural norms all shape professional practice.", "In this piece we outline a practical framework for thinking about consistency of quality while respecting local requirements.", "This is placeholder copy to be replaced with client-approved editorial content."] },
  { slug: "membership-intake-now-open", title: "Membership Intake Now Open", date: "2026-09-24", category: "Announcements", author: "Membership Office", readTime: "2 min", excerpt: "Applications are now being accepted for the upcoming membership intake.", body: ["We are pleased to announce that applications for the upcoming membership intake are now open.", "Visit the Membership page for categories, eligibility and next steps.", "This is placeholder copy to be replaced with client-approved content."] },
  { slug: "a-practical-guide-to-cpd-planning", title: "A Practical Guide to CPD Planning", date: "2026-09-10", category: "Guidance", author: "Professional Development Committee", readTime: "8 min", excerpt: "A step-by-step approach to building a meaningful development plan for the year.", body: ["Continuing professional development is most valuable when it is intentional.", "Start by reflecting on your goals, identify gaps, and choose a balanced mix of learning formats.", "This is placeholder copy to be replaced with client-approved guidance."] },
  { slug: "building-a-career-across-borders", title: "Building a Career Across Borders", date: "2026-08-28", category: "Member Stories", author: "Member Contributor", readTime: "5 min", excerpt: "A member reflects on relocating and rebuilding a professional network abroad.", body: ["Moving countries is as much a professional transition as a personal one.", "This story illustrates the role a professional community can play during that change.", "This is placeholder copy to be replaced with a client-approved member story."] },
  { slug: "technology-and-the-future-of-practice", title: "Technology and the Future of Practice", date: "2026-08-12", category: "Insights", author: "Editorial Team", readTime: "7 min", excerpt: "Considering how emerging tools are reshaping everyday professional work.", body: ["Emerging technologies are changing how professionals work, communicate and deliver value.", "We consider the opportunities, the risks and the enduring importance of judgement.", "This is placeholder copy to be replaced with client-approved editorial content."] },
  { slug: "updated-code-of-conduct-guidance", title: "Updated Code of Conduct Guidance", date: "2026-07-30", category: "Guidance", author: "Standards Committee", readTime: "4 min", excerpt: "An overview of recently updated guidance for members.", body: ["This note summarises updated guidance for members.", "Members should review the full guidance in the resource library.", "This is placeholder copy to be replaced with client-approved content."] },
];

export const articleCategories: ArticleCategory[] = ["Insights", "Announcements", "Guidance", "Member Stories"];

export type Person = { name: string; role: string; group: "Board" | "Committee"; bio: string };
export const people: Person[] = [
  { name: "Name to be confirmed", role: "President", group: "Board", bio: "Biography to be provided by the client." },
  { name: "Name to be confirmed", role: "Vice President", group: "Board", bio: "Biography to be provided by the client." },
  { name: "Name to be confirmed", role: "Secretary", group: "Board", bio: "Biography to be provided by the client." },
  { name: "Name to be confirmed", role: "Treasurer", group: "Board", bio: "Biography to be provided by the client." },
  { name: "Name to be confirmed", role: "Chair, Professional Development", group: "Committee", bio: "Biography to be provided by the client." },
  { name: "Name to be confirmed", role: "Chair, Membership", group: "Committee", bio: "Biography to be provided by the client." },
  { name: "Name to be confirmed", role: "Chair, Events", group: "Committee", bio: "Biography to be provided by the client." },
  { name: "Name to be confirmed", role: "Chair, Communications", group: "Committee", bio: "Biography to be provided by the client." },
];

export const membershipCategories = [
  { name: "Student", for: "Students currently enrolled in a relevant programme of study.", features: ["Access to learning resources", "Student events", "Mentoring opportunities"] },
  { name: "Associate", for: "Early-career professionals building their practice.", features: ["All Student benefits", "CPD programme access", "Networking events", "Knowledge library"], featured: true },
  { name: "Member", for: "Established professionals meeting full eligibility criteria.", features: ["All Associate benefits", "Committee participation", "Voting rights", "Member recognition"] },
  { name: "Corporate", for: "Organisations supporting the development of their teams.", features: ["Team memberships", "Tailored learning", "Event partnerships"] },
];

export const faqs = [
  { q: "Who can apply for membership?", a: "Eligibility depends on the membership category. Detailed criteria will be confirmed and published by the Institute." },
  { q: "How long does the application process take?", a: "Processing times will be confirmed by the Membership Office. Applicants are kept informed at each stage." },
  { q: "Can I upgrade my membership category later?", a: "Yes — members may apply to move to a different category as their career develops, subject to eligibility." },
  { q: "Are membership fees available?", a: "Fee information will be published once approved. Please contact us in the meantime." },
  { q: "Do I need to live in a particular country to join?", a: "The Institute welcomes professionals across multiple countries. Any regional requirements will be noted in the criteria." },
];

export const values = [
  { title: "Integrity", text: "Upholding honesty, transparency and ethical conduct in all we do." },
  { title: "Excellence", text: "Pursuing the highest standards of knowledge and practice." },
  { title: "Collaboration", text: "Building bridges between professionals, regions and disciplines." },
  { title: "Inclusion", text: "Welcoming diverse perspectives and backgrounds." },
];

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
}
export const TODAY = "2026-10-14";
export const isUpcoming = (e: EventItem) => e.date >= TODAY;
