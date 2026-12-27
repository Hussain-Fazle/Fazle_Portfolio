import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeControls } from "@/components/ThemeControls";
import { CursorEffect } from "@/components/CursorEffect";
import { DEVELOPER_PROFILE, EDUCATION } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE =
  "Fazle Hussain | Full Stack Developer (Laravel · Next.js · Node.js)";
const SITE_DESCRIPTION =
  "Portfolio of Fazle Hussain, a Full Stack Developer in Hyderabad, India with 2+ years building booking platforms, custom CMSs, RBAC admin dashboards, and REST APIs with Laravel, Next.js, Node.js, TypeScript, and MySQL.";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Fazle Hussain",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Fazle Hussain",
    "Full Stack Developer",
    "Laravel Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "Web Developer Hyderabad",
    "PHP 8",
    "MySQL",
    "Express.js",
    "REST APIs",
    "RBAC",
    "Custom CMS",
    "Booking Platform Developer",
    "Technical SEO",
  ],
  authors: [{ name: DEVELOPER_PROFILE.fullName, url: DEVELOPER_PROFILE.linkedinUrl }],
  creator: DEVELOPER_PROFILE.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Fazle Hussain — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DEVELOPER_PROFILE.fullName,
  jobTitle: DEVELOPER_PROFILE.roleTitle,
  description: SITE_DESCRIPTION,
  email: `mailto:${DEVELOPER_PROFILE.email}`,
  telephone: DEVELOPER_PROFILE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  sameAs: [DEVELOPER_PROFILE.linkedinUrl, DEVELOPER_PROFILE.githubUrl],
  knowsAbout: [
    "Laravel",
    "PHP 8",
    "Next.js",
    "React",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MySQL",
    "REST APIs",
    "Role-Based Access Control",
    "Tailwind CSS",
    "Bootstrap",
    "CI/CD",
    "VPS",
    "cPanel/WHM",
    "Cloudflare",
    "Technical SEO",
  ],
  alumniOf: EDUCATION.map((edu) => ({
    "@type": "CollegeOrUniversity",
    name: edu.institution,
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-accent="jade"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <CursorEffect />
          {children}
          <ThemeControls />
        </ThemeProvider>
      </body>
    </html>
  );
}
