export const SITE_CONFIG = {
  brand: "VYOMWAY",
  descriptor: "URBAN INFRASTRUCTURE & MOBILITY",
  tagline: "Connecting Places. Moving Cities.",
  parentCompany: "Rethela Technology",
  domain: "vyomway.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vyomway.com",
  ogImage: "/og-image-1200x630.png",
  emails: {
    info: "info@vyomway.com",
    projects: "projects@vyomway.com",
    government: "government@vyomway.com",
    partners: "partners@vyomway.com",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Our Approach", href: "/approach" },
  { label: "For Developers", href: "/developers" },
  { label: "Public Infrastructure", href: "/public-infrastructure" },
  { label: "About Us", href: "/about" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];

export const BRAND_COLORS = {
  navy: "#082B55",
  infraBlue: "#0879B9",
  energyOrange: "#F58220",
  graphite: "#454B54",
  white: "#FFFFFF",
  lightGrey: "#F4F6F8",
  borderGrey: "#E3E8ED",
} as const;
