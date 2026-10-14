// Central brand configuration. Change the name, tagline and contact details here
// and they update everywhere on the site. Replace the logo in components/Logo.tsx.
export const site = {
  name: "Aurevia Institute",
  shortName: "Aurevia",
  monogram: "A",
  tagline: "Advancing Professional Excellence Across Borders",
  description:
    "An international professional membership institute dedicated to professional development, knowledge exchange and collaboration across borders.",
  announcement: {
    enabled: true,
    text: "Applications for the next membership intake are open.",
    linkLabel: "Learn more",
    to: "/membership" as const,
  },
  // PLACEHOLDER — replace with client-approved contact details.
  contact: {
    email: "hello@example.org",
    phone: "+00 0000 0000",
    address: "Office address to be confirmed",
    hours: "Monday – Friday, 9:00 – 17:00 (local time)",
  },
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/membership", label: "Membership" },
  { to: "/events", label: "Events" },
  { to: "/insights", label: "Insights & Resources" },
  { to: "/leadership", label: "Leadership" },
  { to: "/contact", label: "Contact" },
] as const;
