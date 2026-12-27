import React from "react";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { DEVELOPER_PROFILE } from "@/data/portfolio";

const FOOTER_COLUMNS = [
  {
    heading: "Navigation",
    links: [
      { label: "Home", href: "#stage" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
    ],
  },
  {
    heading: "Career",
    links: [
      { label: "Experience", href: "#experience" },
      { label: "Let's Connect", href: "#connect" },
      { label: "Email", href: `mailto:${DEVELOPER_PROFILE.email}` },
    ],
  },
  {
    heading: "Core Stack",
    links: [
      { label: "Laravel & MySQL", href: "#skills" },
      { label: "Next.js & React", href: "#skills" },
      { label: "Node.js & Express", href: "#skills" },
      { label: "TypeScript & Tailwind", href: "#skills" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border bg-background pt-20 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#stage"
              className="inline-flex items-center gap-2.5 text-foreground"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-accent"
              >
                <path
                  d="M12 3a9 9 0 1 0 9 9"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="17.5" cy="6.5" r="2" fill="currentColor" />
              </svg>
              <span className="text-lg font-medium tracking-[-0.02em]">
                {DEVELOPER_PROFILE.brandName}
              </span>
            </a>

            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted-foreground">
              Full Stack Developer in {DEVELOPER_PROFILE.location} with 2+ years
              building booking platforms, CMSs, and admin dashboards with
              Laravel, Next.js, Node.js, and MySQL.
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[13px] font-medium text-foreground">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[14px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-[13px] text-muted-foreground">
          <p>
            © 2026 {DEVELOPER_PROFILE.fullName}. Built with
            Next.js &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              aria-label="Send email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Oversized Cropped Watermark (Reference Signature) */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-4 flex select-none justify-center overflow-hidden"
      >
        <span className="-mb-[0.2em] text-[20vw] font-medium leading-none tracking-[-0.06em] text-foreground/[0.04]">
          {DEVELOPER_PROFILE.watermark}
        </span>
      </div>
    </footer>
  );
}
