export const SITE_CONFIG = {
  brand: "VYOMWAY",
  descriptor: "METRO ACCESS INFRASTRUCTURE",
  tagline: "The Metro is only part of the journey.",
  supportingHeadline: "We connect buildings to the Metro.",
  positioning:
    "VYOMWAY develops shared pedestrian access infrastructure, bringing property owners, developers and public authorities together to create better connections to urban transit.",
  parentCompany: "Rethela Technology",
  parentAttribution: "A venture of Rethela Technology.",
  domain: "vyomway.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vyomway.com",
  contactEmail: "enquiry@vyomway.com",
  ogImage: "/images/vw-home-metro-access-hero.webp",
} as const;

export type NavIconKey =
  | "solutions"
  | "metrolink"
  | "engineering"
  | "atlas"
  | "opportunities"
  | "developers"
  | "authorities"
  | "partners"
  | "about"
  | "approach";

export interface NavSubItem {
  label: string;
  href: string;
  note?: string;
  icon: NavIconKey;
}

export interface NavFeaturedPanel {
  eyebrow: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface NavItem {
  label: string;
  href: string;
  eyebrow: string;
  align?: "left" | "right";
  matchPrefixes?: string[];
  children?: NavSubItem[];
  featuredPanel?: NavFeaturedPanel;
}

export const SOLUTIONS_SUBNAV: NavSubItem[] = [
  {
    label: "Metro Access Solutions",
    href: "/solutions",
    note: "Site-appropriate FOBs, building links, covered walkways, and corridors",
    icon: "solutions",
  },
  {
    label: "MetroLink",
    href: "/metrolink",
    note: "Modular elevated pedestrian platform with interactive 3D architecture",
    icon: "metrolink",
  },
  {
    label: "Engineering Capabilities",
    href: "/metrolink#technical-drawings",
    note: "CAD general arrangements, material schedules, and lifecycle design",
    icon: "engineering",
  },
];

export const OPPORTUNITIES_SUBNAV: NavSubItem[] = [
  {
    label: "Connectivity Atlas",
    href: "/atlas",
    note: "Interactive geographic screening across metro stations and catchments",
    icon: "atlas",
  },
  {
    label: "Project Opportunities",
    href: "/atlas#station-studies",
    note: "Station-level pedestrian access studies and corridor observations",
    icon: "opportunities",
  },
];

export const WHO_WE_WORK_WITH_SUBNAV: NavSubItem[] = [
  {
    label: "For Developers",
    href: "/developers",
    note: "Shared capital participation and direct podium-to-metro connectivity",
    icon: "developers",
  },
  {
    label: "For Public Authorities",
    href: "/public-authorities",
    note: "Coordinated station-area access and private-sector collaboration",
    icon: "authorities",
  },
  {
    label: "Infrastructure Partners",
    href: "/about#partnerships",
    note: "Licensed engineering, EPC, commercial media, and O&M specialists",
    icon: "partners",
  },
];

export const ABOUT_SUBNAV: NavSubItem[] = [
  {
    label: "About VYOMWAY",
    href: "/about",
    note: "Company mandate, institutional governance, and clear role boundaries",
    icon: "about",
  },
  {
    label: "Our Approach",
    href: "/about#approach",
    note: "How we identify, structure, develop, and manage shared transit links",
    icon: "approach",
  },
];

/**
 * Simplified primary navigation:
 * VYOMWAY Logo (links to /) | Solutions | Opportunities | Who We Work With | About | Discuss a Project (CTA)
 */
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Solutions",
    href: "/solutions",
    eyebrow: "Infrastructure & Engineering",
    align: "left",
    matchPrefixes: ["/solutions", "/metrolink", "/compare-solutions"],
    children: SOLUTIONS_SUBNAV,
    featuredPanel: {
      eyebrow: "Reference Platform",
      title: "VYOMWAY MetroLink ML-01",
      summary:
        "Inspect the interactive 3D structural model, CAD drawings, and lifecycle monitoring framework.",
      imageSrc: "/images/metrolink/hero-exterior.webp",
      imageAlt: "Conceptual rendering of VYOMWAY MetroLink elevated walkway",
      ctaLabel: "Explore MetroLink",
      ctaHref: "/metrolink",
    },
  },
  {
    label: "Opportunities",
    href: "/atlas",
    eyebrow: "Corridor Intelligence",
    align: "left",
    matchPrefixes: ["/atlas", "/opportunities", "/stations", "/corridors"],
    children: OPPORTUNITIES_SUBNAV,
    featuredPanel: {
      eyebrow: "Network Screening",
      title: "Metro Connectivity Atlas",
      summary:
        "Map stations, surrounding developments, and candidate shared pedestrian access corridors.",
      imageSrc: "/images/vw-process-identify.webp",
      imageAlt: "Aerial view of urban metro corridor and adjacent developments",
      ctaLabel: "Open Connectivity Atlas",
      ctaHref: "/atlas",
    },
  },
  {
    label: "Who We Work With",
    href: "/developers",
    eyebrow: "Urban Ecosystem",
    align: "right",
    matchPrefixes: ["/developers", "/public-authorities", "/participate"],
    children: WHO_WE_WORK_WITH_SUBNAV,
    featuredPanel: {
      eyebrow: "Shared Infrastructure",
      title: "Built Together Across Properties",
      summary:
        "Multiple neighbouring developments sharing one connection to distribute investment and widen access.",
      imageSrc: "/images/vw-developers-building-access.webp",
      imageAlt: "Conceptual rendering of residential tower linked to metro",
      ctaLabel: "See Shared Model",
      ctaHref: "/developers#shared-model",
    },
  },
  {
    label: "About",
    href: "/about",
    eyebrow: "Company & Governance",
    align: "right",
    matchPrefixes: ["/about"],
    children: ABOUT_SUBNAV,
    featuredPanel: {
      eyebrow: "Institutional Clarity",
      title: "Metro Access Infrastructure",
      summary:
        "Independent development and management coordinator bridging urban transit and surrounding buildings.",
      imageSrc: "/images/vw-solutions-pedestrian-corridor.webp",
      imageAlt: "Illustrative urban pedestrian corridor integrated with transit",
      ctaLabel: "Read About VYOMWAY",
      ctaHref: "/about",
    },
  },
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
