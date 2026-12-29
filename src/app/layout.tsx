import type { Metadata, Viewport } from "next";
import { Inter, Manrope, IBM_Plex_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#082B55",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "VYOMWAY — Better Metro Connectivity for Mumbai",
    template: "%s | VYOMWAY — Urban Infrastructure & Mobility",
  },
  description:
    "The Metro is only part of the journey. VYOMWAY helps connect the places where Mumbai lives and works to the Metro network through better pedestrian infrastructure.",
  applicationName: SITE_CONFIG.brand,
  keywords: [
    "Mumbai Metro pedestrian connectivity",
    "Metro connectivity for commercial developments",
    "FOB development Mumbai",
    "skywalk development",
    "covered pedestrian walkways",
    "Metro station access Mumbai",
    "pedestrian infrastructure project development",
    "VYOMWAY",
    "Rethela Technology",
  ],
  authors: [{ name: SITE_CONFIG.brand, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.parentCompany,
  publisher: SITE_CONFIG.parentCompany,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: `${SITE_CONFIG.brand} — ${SITE_CONFIG.descriptor}`,
    title: "VYOMWAY — The Metro is only part of the journey.",
    description:
      "Better connections between Metro stations and the places people need to reach. Connecting Places. Moving Cities.",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "VYOMWAY — Urban Infrastructure & Mobility. Connecting Places. Moving Cities.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VYOMWAY — The Metro is only part of the journey.",
    description:
      "Better connections between Metro stations and the places people need to reach. Connecting Places. Moving Cities.",
    images: [SITE_CONFIG.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brand,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/icon-512.png`,
    slogan: SITE_CONFIG.tagline,
    description:
      "An urban infrastructure and mobility initiative focused on improving pedestrian connectivity between Metro stations, residential communities, commercial developments, and surrounding neighbourhoods in Mumbai.",
    parentOrganization: {
      "@type": "Organization",
      name: SITE_CONFIG.parentCompany,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_CONFIG.contactEmail,
      contactType: "project enquiries",
    },
  };

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-graphite font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
