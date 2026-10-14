// Central brand configuration. Change the name, contact details and navigation
// here and they update everywhere on the site.
export const site = {
  name: "Thai (Bangkok) Chapter of ICAI",
  shortName: "ICAI Thai Chapter",
  tagline: "Connecting Chartered Accountants in Thailand",
  description:
    "A professional platform for knowledge sharing, networking, continuing professional development and community among ICAI members in Thailand.",
  contact: {
    whatsappDisplay: "+66 61 403 6498",
    whatsappHref: "https://wa.me/66614036498",
    email: "support@icai.org.th",
  },
  icaiUrl: "https://www.icai.org/",
  // Add social links only once verified URLs are supplied.
  social: [] as { label: string; href: string }[],
};

export type NavChild = { to: string; label: string; search?: Record<string, string> | undefined };
export type NavItem = { label: string; to: string; children?: NavChild[] };

export const nav: NavItem[] = [
  {
    label: "The Chapter", to: "/chapter", children: [
      { to: "/chapter/about", label: "About the Chapter" },
      { to: "/chapter/mission-vision", label: "Mission & Vision" },
      { to: "/chapter/chairpersons-message", label: "Chairperson's Message" },
      { to: "/chapter/managing-committee", label: "Managing Committee" },
      { to: "/chapter/advisory-committee", label: "Advisory Committee" },
      { to: "/chapter/past-chairpersons", label: "Past Chairpersons" },
      { to: "/chapter/icai-india", label: "ICAI India Overview" },
      { to: "/chapter/policies", label: "Policies & Documents" },
    ],
  },
  {
    label: "Membership", to: "/membership", children: [
      { to: "/membership", label: "Membership Overview" },
      { to: "/membership/benefits", label: "Membership Benefits" },
      { to: "/membership/types", label: "Types of Membership" },
      { to: "/membership/register", label: "Register Now" },
      { to: "/membership/renew", label: "Renew Membership 2026" },
      { to: "/membership/brochure", label: "Membership Brochure" },
      { to: "/membership/feedback", label: "Member Feedback" },
      { to: "/membership/volunteering", label: "Volunteering" },
    ],
  },
  {
    label: "Events", to: "/events", children: [
      { to: "/events", label: "Upcoming Events" },
      { to: "/events", label: "Past Events", search: { view: "past" } },
    ],
  },
  {
    label: "Media", to: "/media", children: [
      { to: "/media/news", label: "News & Announcements" },
      { to: "/media/gallery", label: "Photo Gallery" },
      { to: "/media/newsletters", label: "Newsletters" },
      { to: "/media/publications", label: "Publications & Downloads" },
      { to: "/media/highlights", label: "Event Highlights" },
    ],
  },
  { label: "New Migrants", to: "/new-migrants" },
  { label: "Sponsorship", to: "/sponsorship" },
  { label: "Programs", to: "/programs" },
  { label: "Login", to: "/login" },
];
