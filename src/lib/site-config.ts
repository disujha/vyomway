export const SITE_CONFIG = {
  brand: "VyomWay",
  wordmark: "VYOMWAY",
  descriptor: "URBAN CONNECTIVITY DEVELOPMENT PARTNER",
  tagline: "Better Metro Access. Built Together.",
  heroHeadline: "Making the Last Connection Work.",
  heroSubheading:
    "Shared infrastructure connecting metro stations, developments and communities through coordinated private participation.",
  supportingHeadline: "Better Metro Access. Built Together.",
  positioning:
    "VyomWay identifies metro-area connectivity gaps, brings developers, communities and public authorities together, structures shared participation and coordinates pedestrian infrastructure from feasibility to long-term operations.",
  parentCompany: "Rethela Technology",
  parentAttribution: "A venture of Rethela Technology.",
  founderName: "Sunil Jha",
  founderTitle: "Founder & CEO",
  founderEmail: "sunil@vyomway.com",
  contactEmail: "enquiry@vyomway.com",
  contactPhone: "+91 85858 10708",
  contactPhoneHref: "tel:+918585810708",
  whatsappDigits: "918585810708",
  domain: "vyomway.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vyomway.com",
  ogImage: "/images/vw-home-metro-access-hero.webp",
} as const;

export interface DownloadableResource {
  id: string;
  docCode: string;
  version: string;
  releaseDate: string;
  title: string;
  audience: string;
  summary: string;
  href: string;
  pages: string;
}

export const DOWNLOADABLE_RESOURCES: DownloadableResource[] = [
  {
    id: "institutional-concept-brief",
    docCode: "VW-INST-01",
    version: "v2.0",
    releaseDate: "January 2027",
    title: "VyomWay Institutional Concept Brief",
    audience: "Public Authorities & Metro Agencies",
    summary:
      "Multi-beneficiary metro-access structuring, policy distinctions, separate authority concession framework, and statutory role boundaries.",
    href: "/downloads/VyomWay-Institutional-Concept-Brief-v2.0.pdf",
    pages: "4-page A4 PDF",
  },
  {
    id: "developer-society-brochure",
    docCode: "VW-DEV-02",
    version: "v2.0",
    releaseDate: "January 2027",
    title: "VyomWay Developer & Society Brochure",
    audience: "Developers, Property Owners & Housing Societies",
    summary:
      "How neighbouring developments, societies, and campuses share pedestrian access capital, engineering coordination, and ongoing maintenance.",
    href: "/downloads/VyomWay-Developer-Society-Brochure-v2.0.pdf",
    pages: "4-page A4 PDF",
  },
  {
    id: "metrolink-reference-overview",
    docCode: "VW-ML01-03",
    version: "v2.0",
    releaseDate: "January 2027",
    title: "VyomWay MetroLink ML-01 Reference Overview",
    audience: "Engineers, Architects & Project Stakeholders",
    summary:
      "Conceptual elevated pedestrian reference platform covering structural alternatives, monsoon/coastal durability, accessibility, and proposed monitoring.",
    href: "/downloads/VyomWay-MetroLink-ML01-Reference-Overview-v2.0.pdf",
    pages: "4-page A4 PDF",
  },
];

export type NavIconKey =
  | "home"
  | "solutions"
  | "fobs"
  | "building"
  | "walkway"
  | "corridor"
  | "process"
  | "shared"
  | "funding"
  | "atlas"
  | "stations"
  | "opportunities"
  | "developers"
  | "authorities"
  | "communities"
  | "partners"
  | "about"
  | "company"
  | "metrolink"
  | "governance";

export interface NavSubItem {
  label: string;
  href: string;
  note?: string;
  icon: NavIconKey;
}

export interface NavItem {
  label: string;
  href: string;
  eyebrow?: string;
  align?: "left" | "right";
  matchPrefixes?: string[];
  children?: NavSubItem[];
}

export const SOLUTIONS_SUBNAV: NavSubItem[] = [
  {
    label: "Metro Access Solutions",
    href: "/solutions",
    note: "Site-first selection across all pedestrian access typologies",
    icon: "solutions",
  },
  {
    label: "Pedestrian FOBs",
    href: "/solutions#fobs",
    note: "Grade-separated crossings with lifts and covered stairs",
    icon: "fobs",
  },
  {
    label: "Building-Integrated Connections",
    href: "/solutions#building-links",
    note: "Direct podium and concourse-level interfaces",
    icon: "building",
  },
  {
    label: "Covered Pedestrian Walkways",
    href: "/solutions#covered-walkways",
    note: "Monsoon-ready, naturally ventilated sheltered corridors",
    icon: "walkway",
  },
  {
    label: "Integrated Urban Connections",
    href: "/solutions#urban-corridors",
    note: "Coordinated street plazas, step-free cores, and links",
    icon: "corridor",
  },
];

export const HOW_IT_WORKS_SUBNAV: NavSubItem[] = [
  {
    label: "Project Development Process",
    href: "/#how-it-works",
    note: "Six-stage pathway from catchment screening to lifecycle O&M",
    icon: "process",
  },
  {
    label: "Shared Beneficiary Model",
    href: "/#shared-model",
    note: "One shared connection structured across multiple beneficiaries",
    icon: "shared",
  },
  {
    label: "Funding & Lifecycle Management",
    href: "/#funding-sustainability",
    note: "Capital participation, contracted O&M, and separate authority frameworks",
    icon: "funding",
  },
];

export const OPPORTUNITIES_SUBNAV: NavSubItem[] = [
  {
    label: "Connectivity Atlas",
    href: "/atlas",
    note: "Interactive screening map separating station and assessment status",
    icon: "atlas",
  },
  {
    label: "Station Assessments",
    href: "/atlas#station-studies",
    note: "Station-level access observations and items pending verification",
    icon: "stations",
  },
  {
    label: "Project Opportunities",
    href: "/atlas#opportunities",
    note: "Published connectivity gaps open for stakeholder dialogue",
    icon: "opportunities",
  },
];

export const WHO_WE_WORK_WITH_SUBNAV: NavSubItem[] = [
  {
    label: "Developers & Property Owners",
    href: "/developers",
    note: "Shared capital participation and coordinated project development",
    icon: "developers",
  },
  {
    label: "Public Authorities",
    href: "/public-authorities",
    note: "Coordinated catchment pipeline, private capital mobilisation & O&M",
    icon: "authorities",
  },
  {
    label: "Housing Societies & Communities",
    href: "/participate",
    note: "Safer, sheltered, step-free routes and community gap reporting",
    icon: "communities",
  },
  {
    label: "Engineering & EPC Partners",
    href: "/about#partnerships",
    note: "Licensed engineers, architects, EPC contractors, lifts, and O&M",
    icon: "partners",
  },
];

export const ABOUT_SUBNAV: NavSubItem[] = [
  {
    label: "About VyomWay",
    href: "/about",
    note: "Urban connectivity development partner mandate and capabilities",
    icon: "about",
  },
  {
    label: "Company & Governance",
    href: "/about#organisation",
    note: "Rethela Technology venture, leadership, and organisational stage",
    icon: "company",
  },
  {
    label: "MetroLink Engineering Reference",
    href: "/metrolink",
    note: "Conceptual ML-01 interactive 3D model, CAD drawings & configurator",
    icon: "metrolink",
  },
  {
    label: "Role Boundaries",
    href: "/about#governance",
    note: "Clear separation across VyomWay, specialists, EPC, and authorities",
    icon: "governance",
  },
];

/**
 * Reorganised Version 2.0 Primary Navigation:
 * Home | Solutions | How It Works | Opportunities | Who We Work With | About | Discuss a Project (CTA)
 */
export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    matchPrefixes: ["/"],
  },
  {
    label: "Solutions",
    href: "/solutions",
    eyebrow: "Metro Access Typologies",
    align: "left",
    matchPrefixes: ["/solutions", "/compare-solutions"],
    children: SOLUTIONS_SUBNAV,
  },
  {
    label: "How It Works",
    href: "/#how-it-works",
    eyebrow: "Development & Structuring",
    align: "left",
    matchPrefixes: ["/approach", "/project-development"],
    children: HOW_IT_WORKS_SUBNAV,
  },
  {
    label: "Opportunities",
    href: "/atlas",
    eyebrow: "Connectivity Intelligence",
    align: "left",
    matchPrefixes: ["/atlas", "/opportunities", "/stations", "/corridors"],
    children: OPPORTUNITIES_SUBNAV,
  },
  {
    label: "Who We Work With",
    href: "/developers",
    eyebrow: "Stakeholders & Partners",
    align: "right",
    matchPrefixes: ["/developers", "/public-authorities", "/participate"],
    children: WHO_WE_WORK_WITH_SUBNAV,
  },
  {
    label: "About",
    href: "/about",
    eyebrow: "Organisation & Reference",
    align: "right",
    matchPrefixes: ["/about", "/metrolink"],
    children: ABOUT_SUBNAV,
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
