"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";
import { GitHubIcon } from "./SocialIcons";

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(
    PROJECTS[0]?.id ?? null
  );
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const updateCursor = (e: React.MouseEvent<HTMLElement>) => {
    setCursorPos({
      x: e.clientX,
      y: e.clientY,
    });
  };

  return (
    <section
      id="projects"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Editorial Header */}
      <MotionReveal className="max-w-4xl">
        <p className="mb-4 text-[13px] font-medium uppercase tracking-wider text-accent-ink">
          Projects Showcase
        </p>
        <h2 className="text-[clamp(2.125rem,4.2vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.04em] text-balance text-foreground">
          Production platforms &amp; CMSs
        </h2>
        <p className="mt-4 max-w-5xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Hover any project row to preview the interface. Real-world booking
          engines, custom CMSs, and full stack web applications built with
          Laravel, Next.js, Node.js, TypeScript, and MySQL.
        </p>
      </MotionReveal>

      {/* Numbered Horizontal Rows with Floating Hover Image Reveal */}
      <div className="mt-14 border-b border-border">
        {PROJECTS.map((project, index) => {
          const num = String(index + 1).padStart(2, "0");
          const isHovered = hoveredId === project.id;
          const isExpandedMobile = expandedMobileId === project.id;
          const shortTitle = project.title.split(" — ")[0];

          return (
            <article
              key={project.id}
              onMouseEnter={(e) => {
                updateCursor(e);
                setHoveredId(project.id);
              }}
              onMouseLeave={() => setHoveredId(null)}
              onMouseMove={updateCursor}
              className="group relative border-t border-border py-8 transition-colors duration-300 hover:bg-muted/25 sm:py-11"
            >
              <div className="relative z-10 grid items-start gap-5 px-2 md:grid-cols-12 md:items-center md:gap-8">
                {/* 01..04 Index + Title */}
                <div className="flex items-baseline gap-6 md:col-span-6 lg:col-span-6">
                  <span
                    className={`font-mono text-xs transition-colors duration-300 ${
                      isHovered ? "text-accent" : "text-muted-foreground"
                    }`}
                  >
                    {num}
                  </span>
                  <div>
                    <h3 className="text-2xl font-normal tracking-[-0.03em] text-foreground transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {shortTitle}
                    </h3>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {project.subtitle}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-card/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors group-hover:border-accent/30 group-hover:text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Description & Links */}
                <div className="flex flex-col justify-between gap-4 md:col-span-6 md:flex-row md:items-center lg:col-span-6">
                  <p className="max-w-md text-[14px] leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/90">
                    {project.description}
                  </p>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMobileId(
                          isExpandedMobile ? null : project.id
                        )
                      }
                      className="rounded-full border border-border bg-card px-3 py-1.5 text-[12px] font-medium text-foreground md:hidden"
                    >
                      {isExpandedMobile ? "Hide preview" : "Preview"}
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${shortTitle} source on GitHub`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      aria-label={`Inquire about ${shortTitle}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-200 group-hover:border-accent/60 group-hover:bg-accent group-hover:text-accent-foreground"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Desktop Cursor-Following Floating Hover Image Reveal */}
              <div
                aria-hidden={!isHovered}
                style={{
                  left: `${cursorPos.x}px`,
                  top: `${cursorPos.y}px`,
                  transform: isHovered
                    ? `translate3d(-50%, ${
                        cursorPos.y < 260 ? "22px" : "calc(-100% - 20px)"
                      }, 0) scale(1)`
                    : `translate3d(-50%, ${
                        cursorPos.y < 260 ? "10px" : "calc(-100% - 8px)"
                      }, 0) scale(0.94)`,
                }}
                className={`pointer-events-none fixed z-40 hidden w-[340px] overflow-hidden rounded-2xl border border-accent/35 bg-[#0b0e0d] shadow-2xl transition-[opacity,transform] duration-150 ease-out md:block lg:w-[380px] ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="relative aspect-video w-full">
                  <Image
                    src={project.image}
                    alt={`${shortTitle} interface preview`}
                    fill
                    sizes="(max-width: 1024px) 360px, 420px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/10 bg-[#0b0e0d]/95 px-4 py-2.5 text-[12px] text-white/80">
                  <span className="font-medium text-white">{shortTitle}</span>
                  <span className="font-mono text-[11px] text-accent">
                    {project.stack.slice(0, 3).join(" · ")}
                  </span>
                </div>
              </div>

              {/* Mobile Expandable Preview */}
              {isExpandedMobile && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-[#0b0e0d] md:hidden">
                  <div className="relative aspect-video w-full">
                    <Image
                      src={project.image}
                      alt={`${shortTitle} interface preview`}
                      fill
                      sizes="100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
