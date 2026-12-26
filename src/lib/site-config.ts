export const SITE_CONFIG = {
  brand: "VYOMWAY",
  descriptor: "URBAN INFRASTRUCTURE & MOBILITY",
  tagline: "Connecting Places. Moving Cities.",
  parentCompany: "Rethela Technology",
  parentAttribution: "A venture of Rethela Technology.",
  domain: "vyomway.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vyomway.com",
  ogImage: "/og-image-1200x630.png",
} as const;

export interface NavChild {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export const SOLUTION_NAV_CHILDREN: NavChild[] = [
  {
    label: "Elevated Walkways & Skywalks",
    href: "/solutions#elevated-walkways",
    description: "Covered pedestrian bridges and grade-separated urban corridors",
  },
  {
    label: "Integrated Access Infrastructure",
    href: "/solutions#integrated-access",
    description: "Passenger lifts, escalators, travellators, and access terminals",
  },
  {
    label: "Automated Passenger Systems",
    href: "/solutions#automated-systems",
    description: "Exploratory elevated guideway and passenger cabin concepts",
  },
  {
    label: "Custom Connectivity Infrastructure",
    href: "/solutions#custom-infrastructure",
    description: "Site-specific hybrid and multi-level connectivity solutions",
  },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Solutions",
    href: "/solutions",
    children: SOLUTION_NAV_CHILDREN,
  },
  { label: "Our Approach", href: "/approach" },
  { label: "For Developers", href: "/developers" },
  { label: "Public Infrastructure", href: "/public-infrastructure" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "About Us", href: "/about" },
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
