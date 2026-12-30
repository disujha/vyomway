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

export interface NavSubItem {
  label: string;
  href: string;
  note?: string;
}

export interface NavItem {
  label: string;
  href: string;
  featured?: boolean;
  children?: NavSubItem[];
}

export const SOLUTIONS_SUBNAV: NavSubItem[] = [
  {
    label: "All Connectivity Solutions",
    href: "/solutions",
    note: "Full typology overview",
  },
  {
    label: "Direct Metro Connectivity",
    href: "/solutions#direct-metro",
    note: "Concourse-to-podium links",
  },
  {
    label: "Foot Over Bridges (FOBs)",
    href: "/solutions#fobs",
    note: "Arterial & highway crossings",
  },
  {
    label: "Skywalks",
    href: "/solutions#skywalks",
    note: "Multi-block elevated corridors",
  },
  {
    label: "Covered Pedestrian Links",
    href: "/solutions#covered-links",
    note: "Weather-protected at-grade routes",
  },
  {
    label: "Elevated Pedestrian Connections",
    href: "/solutions#elevated-links",
    note: "Grade-separated station interfaces",
  },
  {
    label: "Compare Solutions",
    href: "/solutions#compare",
    note: "Objective site decision matrix",
  },
];

/**
 * Focused primary public navigation (5 items + 1 primary CTA).
 * MetroLink is surfaced as the flagship connectivity system alongside Solutions,
 * Connectivity Atlas, For Developers, and About. For Communities remains accessible
 * in the footer and secondary navigation.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "MetroLink", href: "/metrolink", featured: true },
  { label: "Solutions", href: "/solutions", children: SOLUTIONS_SUBNAV },
  { label: "Connectivity Atlas", href: "/atlas" },
  { label: "For Developers", href: "/developers" },
  { label: "About", href: "/about" },
];

export const BRAND_COLORS = {
  navy: "#082B55",
  infraBlue: "#0879B9",
  energyOrange: "#F58220",
  urbanGreen: "#1E6B52",
  graphite: "#454B54",
  steelGrey: "#5B6674",
  white: "#FFFFFF",
  lightGrey: "#F4F6F8",
  borderGrey: "#E3E8ED",
} as const;
