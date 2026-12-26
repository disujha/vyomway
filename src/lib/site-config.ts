export const SITE_CONFIG = {
  brand: "VYOMWAY",
  descriptor: "URBAN INFRASTRUCTURE & MOBILITY",
  tagline: "Connecting Places. Moving Cities.",
  parentCompany: "Rethela Technology",
  parentAttribution: "A venture of Rethela Technology.",
  domain: "vyomway.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vyomway.com",
  contactEmail: "enquiry@vyomway.com",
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
    description: "Pedestrian bridges and covered elevated links",
  },
  {
    label: "Integrated Access Infrastructure",
    href: "/solutions#integrated-access",
    description: "Lifts, escalators, travellators and terminals",
  },
  {
    label: "Automated Passenger Systems",
    href: "/solutions#automated-systems",
    description: "Site-dependent guided passenger concepts",
  },
  {
    label: "Custom Connectivity Infrastructure",
    href: "/solutions#custom-infrastructure",
    description: "Hybrid and bespoke site-specific links",
  },
];

export const ABOUT_NAV_CHILDREN: NavChild[] = [
  {
    label: "About VYOMWAY",
    href: "/about",
    description: "Mission, values and project-development focus",
  },
];

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Solutions",
    href: "/solutions",
    children: SOLUTION_NAV_CHILDREN,
  },
  { label: "For Developers", href: "/developers" },
  { label: "Our Approach", href: "/approach" },
  {
    label: "About",
    href: "/about",
    children: ABOUT_NAV_CHILDREN,
  },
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
