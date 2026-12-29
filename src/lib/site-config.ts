export const SITE_CONFIG = {
  brand: "VYOMWAY",
  descriptor: "URBAN INFRASTRUCTURE & MOBILITY",
  tagline: "Connecting Places. Moving Cities.",
  positioning:
    "Better connections between Metro stations and the places people need to reach.",
  parentCompany: "Rethela Technology",
  parentAttribution: "A venture of Rethela Technology.",
  domain: "vyomway.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vyomway.com",
  contactEmail: "enquiry@vyomway.com",
  ogImage: "/og-image-1200x630.png",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

/**
 * Aggressively simplified public navigation (5 items + 1 primary CTA).
 * Zero internal UCI terminology or competing CTA clutter.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Connectivity Atlas", href: "/atlas" },
  { label: "For Developers", href: "/developers" },
  { label: "For Communities", href: "/participate" },
  { label: "About", href: "/about" },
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
