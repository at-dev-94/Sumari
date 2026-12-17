export const site = {
  name: "Mary Grag Events & Hospitality",
  shortName: "Mary Grag",
  tagline: "Thoughtfully Planned. Beautifully Executed.",
  email: "savannahrussell332@gmail.com",
  description:
    "Mary Grag Events & Hospitality plans corporate gatherings, private celebrations, and catering with calm coordination and careful hospitality.",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/corporate-events", label: "Corporate" },
  { href: "/private-celebrations", label: "Private" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/corporate-events", label: "Corporate Events" },
  { href: "/private-celebrations", label: "Private Celebrations" },
  { href: "/catering", label: "Catering & Hospitality" },
  { href: "/gallery", label: "Event Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
] as const;

export function photo(id: string) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;
}
