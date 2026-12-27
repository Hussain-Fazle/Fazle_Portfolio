"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MotionReveal } from "./MotionReveal";

interface HubNode {
  id: string;
  name: string;
  experience: string;
  detail: string;
  side: "left" | "right";
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  color: string;
  logoSrc: string;
  logoClassName?: string;
  pathD: string;
  pulseDelay: string;
}

const HUB_NODES: HubNode[] = [
  // Left Outer (x = 9%)
  {
    id: "laravel",
    name: "Laravel",
    experience: "2+ yrs",
    detail: "PHP 8, MVC architecture, Blade, RBAC dashboards, REST APIs & CMSs.",
    side: "left",
    x: 9,
    y: 18,
    color: "#f0513f",
    logoSrc: "/tech/laravel.svg",
    pathD: "M 90 85 C 210 85, 320 205, 452 215",
    pulseDelay: "0s",
  },
  {
    id: "mysql",
    name: "MySQL",
    experience: "2+ yrs",
    detail: "Relational schemas, booking engines, fare rules, CRM & query tuning.",
    side: "left",
    x: 9,
    y: 50,
    color: "#00618a",
    logoSrc: "/tech/mysql.svg",
    logoClassName: "dark:brightness-150",
    pathD: "M 90 235 L 452 235",
    pulseDelay: "0.7s",
  },
  {
    id: "java",
    name: "Java",
    experience: "Core",
    detail: "Object-oriented programming, data structures & backend fundamentals.",
    side: "left",
    x: 9,
    y: 82,
    color: "#ea2d2e",
    logoSrc: "/tech/java.svg",
    pathD: "M 90 385 C 210 385, 320 265, 452 255",
    pulseDelay: "1.4s",
  },

  // Left Inner (x = 26%)
  {
    id: "nodejs",
    name: "Node.js",
    experience: "2+ yrs",
    detail: "RESTful APIs, authentication, Access/Refresh Tokens & server tooling.",
    side: "left",
    x: 26,
    y: 28,
    color: "#5fa04e",
    logoSrc: "/tech/nodejs.svg",
    pathD: "M 260 132 C 340 132, 380 210, 452 218",
    pulseDelay: "0.4s",
  },
  {
    id: "express",
    name: "Express.js",
    experience: "2+ yrs",
    detail: "Modular middleware pipelines, API integration & backend services.",
    side: "left",
    x: 26,
    y: 50,
    color: "#e2e8f0",
    logoSrc: "/tech/express.svg",
    logoClassName: "dark:invert",
    pathD: "M 260 235 L 452 235",
    pulseDelay: "1.1s",
  },
  {
    id: "vscode",
    name: "VS Code",
    experience: "Daily",
    detail: "Debugging, Postman API testing, code optimization & PHP/TS workflow.",
    side: "left",
    x: 26,
    y: 72,
    color: "#007acc",
    logoSrc: "/tech/vscode.svg",
    pathD: "M 260 338 C 340 338, 380 260, 452 252",
    pulseDelay: "1.9s",
  },

  // Right Inner (x = 74%)
  {
    id: "nextjs",
    name: "Next.js",
    experience: "2+ yrs",
    detail: "App Router, Server Components, SEO-friendly frontends & custom CMSs.",
    side: "right",
    x: 74,
    y: 28,
    color: "#f8fafc",
    logoSrc: "/tech/nextjs.svg",
    logoClassName: "dark:invert",
    pathD: "M 740 132 C 660 132, 620 210, 548 218",
    pulseDelay: "0.2s",
  },
  {
    id: "react",
    name: "React",
    experience: "2+ yrs",
    detail: "Reusable UI components, hooks, dynamic deal pages & dashboards.",
    side: "right",
    x: 74,
    y: 50,
    color: "#61dafb",
    logoSrc: "/tech/react.svg",
    pathD: "M 740 235 L 548 235",
    pulseDelay: "0.9s",
  },
  {
    id: "typescript",
    name: "TypeScript",
    experience: "2+ yrs",
    detail: "Type-safe Next.js frontends, REST API contracts & RBAC interfaces.",
    side: "right",
    x: 74,
    y: 72,
    color: "#007acc",
    logoSrc: "/tech/typescript.svg",
    pathD: "M 740 338 C 660 338, 620 260, 548 252",
    pulseDelay: "1.6s",
  },

  // Right Outer (x = 91%)
  {
    id: "javascript",
    name: "JavaScript",
    experience: "2+ yrs",
    detail: "Modern ES6+, async API workflows & cross-browser performance.",
    side: "right",
    x: 91,
    y: 18,
    color: "#f0db4f",
    logoSrc: "/tech/javascript.svg",
    pathD: "M 910 85 C 790 85, 680 205, 548 215",
    pulseDelay: "0.5s",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    experience: "2+ yrs",
    detail: "Responsive UI systems alongside Bootstrap, HTML5, CSS3 & Blade.",
    side: "right",
    x: 91,
    y: 50,
    color: "#38bdf8",
    logoSrc: "/tech/tailwind.svg",
    pathD: "M 910 235 L 548 235",
    pulseDelay: "1.3s",
  },
  {
    id: "git",
    name: "Git & DevOps",
    experience: "2+ yrs",
    detail: "GitHub, CI/CD, VPS, cPanel/WHM, Cloudflare & technical SEO.",
    side: "right",
    x: 91,
    y: 82,
    color: "#f34f29",
    logoSrc: "/tech/git.svg",
    pathD: "M 910 385 C 790 385, 680 265, 548 255",
    pulseDelay: "2.1s",
  },
];

export function SkillsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [autoLitIndex, setAutoLitIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAutoLitIndex((prev) => (prev + 1) % HUB_NODES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const activeNode =
    HUB_NODES.find((n) => n.id === hoveredId) ?? HUB_NODES[autoLitIndex];

  return (
    <section
      id="skills"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:py-28"
    >
      {/* Split Editorial Header matching Reference */}
      <MotionReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-[13px] font-medium uppercase tracking-wider text-accent-ink">
            Skills &amp; Ecosystem
          </p>
          <h2 className="max-w-4xl text-[clamp(2.125rem,4.2vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.04em] text-balance text-foreground">
            Plugs into the stack you already use
          </h2>
        </div>

        {/* <p className="max-w-[26rem] text-[15px] leading-relaxed text-muted-foreground">
          2.3+ years of full stack engineering across Laravel, Next.js,
          TypeScript, Node.js, and MySQL—connecting resilient APIs to fast UI.
        </p> */}
      </MotionReveal>

      {/* Desktop Animated Hub & Connector Diagram */}
      <MotionReveal delayMs={120} className="mt-14 hidden md:block">
        <div className="relative mx-auto h-[470px] w-full max-w-5xl select-none">
          {/* SVG Bezier Connectors + Animated Light Pulses */}
          <svg
            viewBox="0 0 1000 470"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {HUB_NODES.map((node) => {
              const isLit = activeNode.id === node.id;
              return (
                <path
                  key={node.id}
                  d={node.pathD}
                  stroke={isLit ? "var(--accent)" : "currentColor"}
                  strokeOpacity={isLit ? 0.55 : 0.45}
                  strokeWidth={isLit ? "1.1" : "0.85"}
                  className={
                    isLit
                      ? "transition-all duration-300"
                      : "text-border transition-all duration-300"
                  }
                />
              );
            })}
          </svg>

          {/* Center Glowing Hub matching Reference Image */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            {/* Static Concentric Rounded-Square Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[28px] border border-accent/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[34px] border border-accent/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-9 rounded-[40px] border border-accent/10"
            />

            <div
              className="relative flex h-24 w-24 items-center justify-center rounded-[22px] border border-white/10 bg-[#070b0a] text-white shadow-[0_0_40px_-8px_color-mix(in_oklab,var(--accent),transparent_55%)]"
              style={{
                backgroundImage:
                  "radial-gradient(85% 85% at 50% 80%, color-mix(in oklab, var(--accent), transparent 78%) 0%, transparent 72%)",
              }}
            >
              {/* Top-edge subtle accent light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-accent/70 to-transparent"
              />

              {/* Left & Right Connection Pins */}
              <div
                aria-hidden="true"
                className="absolute -left-[3.5px] flex flex-col gap-3.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
              </div>
              <div
                aria-hidden="true"
                className="absolute -right-[3.5px] flex flex-col gap-3.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
              </div>

              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-white"
              >
                <path
                  d="M12 3a9 9 0 1 0 9 9"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
                <circle cx="17.5" cy="6.5" r="2.2" fill="var(--accent)" />
              </svg>
            </div>
          </div>

          {/* 12 Interactive Skill Tiles */}
          {HUB_NODES.map((node, index) => {
            const isLit = activeNode.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  animationDelay: `${index * 0.25}s`,
                }}
                className="animate-node-breathe group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 focus:outline-none"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-300 ${
                    isLit
                      ? "scale-105 border-accent/40 bg-card shadow-[0_0_24px_-6px_color-mix(in_oklab,var(--accent),transparent_45%)]"
                      : "border-border/60 bg-card/95 group-hover:scale-105 group-hover:border-accent/35"
                  }`}
                >
                  <Image
                    src={node.logoSrc}
                    alt=""
                    width={34}
                    height={34}
                    unoptimized
                    aria-hidden="true"
                    className={`h-[34px] w-[34px] object-contain transition-transform duration-300 group-hover:scale-110 ${node.logoClassName ?? ""}`}
                  />
                </div>

                <span
                  className={`whitespace-nowrap text-[12px] font-medium transition-colors ${
                    isLit ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {node.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Skill Inspector Pill */}
        <div className="mt-4 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-border bg-card/80 px-5 py-2.5 text-[13px] shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-medium text-foreground">{activeNode.name}</span>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent-ink">
              {activeNode.experience}
            </span>
            <span className="text-muted-foreground">{activeNode.detail}</span>
          </div>
        </div>
      </MotionReveal>

      {/* Mobile & Tablet Grid Fallback */}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden">
        {HUB_NODES.map((node) => (
          <div
            key={node.id}
            className="flex flex-col items-center rounded-2xl border border-border bg-card p-4 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl">
              <Image
                src={node.logoSrc}
                alt=""
                width={32}
                height={32}
                unoptimized
                aria-hidden="true"
                className={`h-8 w-8 object-contain ${node.logoClassName ?? ""}`}
              />
            </div>
            <span className="mt-2.5 text-[14px] font-medium text-foreground">
              {node.name}
            </span>
            <span className="mt-0.5 font-mono text-[11px] text-muted-foreground">
              {node.experience}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
