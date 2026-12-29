import type { Metadata, Viewport } from "next";
import { Figtree, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} · ${site.role}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.positioning,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.shortName} · ${site.role}`,
    description: site.positioning,
    url: site.url,
    siteName: site.shortName,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/profile.jpg", alt: `${site.name} portrait` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} · ${site.role}`,
    description: site.positioning,
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0c0d",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressCountry: "IN",
    },
    sameAs: [site.github, site.linkedin],
    worksFor: {
      "@type": "Organization",
      name: site.company,
    },
  };

  return (
    <html lang="en" className={`${newsreader.variable} ${figtree.variable} ${plex.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
