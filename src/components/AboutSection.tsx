"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Code2, Database, Server, Terminal } from "lucide-react";

interface AboutStep {
  num: number;
  heading: string;
  description: string;
}

const ABOUT_STEPS: AboutStep[] = [
  {
    num: 1,
    heading: "2+ years shipping live platforms",
    description:
      "Full Stack Developer based in Hyderabad building booking platforms, custom CMSs, and admin back-offices with Laravel, Next.js, Node.js, and MySQL.",
  },
  {
    num: 2,
    heading: "Laravel, Node & RBAC backends",
    description:
      "PHP 8, Laravel MVC, Express.js REST APIs, Access/Refresh Token auth, 5-role RBAC dashboards, and Stripe / Trust Payments integrations.",
  },
  {
    num: 3,
    heading: "Fast, SEO-friendly frontends",
    description:
      "Next.js, React, TypeScript, Blade, Tailwind CSS, and Bootstrap interfaces—reusable components that cut UI development time by 25%.",
  },
  {
    num: 4,
    heading: "Deployment, MySQL & leadership",
    description:
      "Leading a 4-person cross-functional team on 3 live UK travel websites with VPS CI/CD, cPanel/WHM, Cloudflare, and technical SEO.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [selectedPill, setSelectedPill] = useState(0);
  const [routines, setRoutines] = useState([true, true, false]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      setProgress(raw * (ABOUT_STEPS.length - 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const activeIndex = Math.round(progress);

  const jumpToCard = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.innerWidth < 1024) {
      setProgress(index);
      return;
    }
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetTop =
      el.offsetTop + (scrollable * index) / (ABOUT_STEPS.length - 1);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const toggleRoutine = (idx: number) => {
    setRoutines((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const renderCardContent = (idx: number) => {
    switch (idx) {
      case 0:
        return (
          <>
            <div className="flex shrink-0 items-center gap-4 border-b border-white/8 px-6 py-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-[13px] font-medium text-white/60">
                Profile
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-7">
              <div className="flex shrink-0 items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                <span className="truncate text-[13px] text-white/75 sm:text-[14px]">
                  Summarize Fazle Hussain&apos;s full stack background
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground"
                >
                  <ArrowUp className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <div>
                  <h4 className="text-[16px] font-medium text-white sm:text-[17px]">
                    Fazle Hussain · Full Stack Developer
                  </h4>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-white/65 sm:text-[14px]">
                    2+ years building booking platforms, custom CMSs, and admin
                    back-offices with Laravel, Next.js, and Node.js. Currently
                    leading a 4-person team across 3 live UK travel websites.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  {["Laravel", "Next.js", "Node.js"].map((pill, pIdx) => {
                    const active = selectedPill === pIdx;
                    return (
                      <button
                        key={pill}
                        type="button"
                        onClick={() => setSelectedPill(pIdx)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors sm:text-[13px] ${
                          active
                            ? "bg-white text-[#0b0e0d]"
                            : "bg-white/6 text-white/65 hover:bg-white/12 hover:text-white"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{pill}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        );

      case 1:
        return (
          <>
            <div className="flex shrink-0 items-center gap-4 border-b border-white/8 px-6 py-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-[13px] font-medium text-white/60">
                Backend Summary
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-7">
              <div className="shrink-0 divide-y divide-white/8 rounded-2xl border border-white/8 bg-white/[0.02]">
                {[
                  { file: "Laravel MVC & RBAC", meta: "5 roles" },
                  { file: "Node.js + Express REST APIs", meta: "JWT/Auth" },
                  { file: "Stripe & Trust Payments", meta: "Integrated" },
                ].map((row) => (
                  <div
                    key={row.file}
                    className="flex items-center justify-between gap-2 px-4 py-3 text-[12.5px] sm:py-3.5 sm:text-[14px]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 truncate text-white/80">
                      <Server className="h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                      <span className="truncate">{row.file}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[12px] text-white/45 sm:text-[13px]">
                      {row.meta}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-1 flex-col justify-center space-y-3 rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-[13px] text-white/80 sm:p-5 sm:text-[14px]">
                {[
                  "Access/Refresh Token authentication & role-based dashboards.",
                  "Custom booking engines, dynamic fare rules & CRM workflows.",
                  "End-to-end API testing with Postman & clean PHP 8 codebases.",
                ].map((point, i) => (
                  <div key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/15 font-mono text-[11px] text-accent">
                      {i + 1}
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      case 2:
        return (
          <>
            <div className="flex shrink-0 items-center gap-4 border-b border-white/8 px-6 py-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-[13px] font-medium text-white/60">
                Frontend Architecture
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-7">
              <div className="flex shrink-0 justify-end">
                <div className="rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-[13px] text-white/90 sm:text-[14px]">
                  How do you deliver fast, SEO-ready web UIs?
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/8 bg-white/[0.02] p-5 sm:p-6">
                <p className="text-[13.5px] leading-relaxed text-white/80 sm:text-[15px]">
                  Reusable UI components in Next.js, TypeScript, Blade, Tailwind
                  CSS, and Bootstrap—built with semantic HTML, cross-browser
                  consistency, and accessibility that helped cut UI development
                  time by 25%.
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    { n: "1", label: "Next.js + TypeScript" },
                    { n: "2", label: "Semantic HTML & SEO" },
                  ].map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[12px] text-white/75 sm:text-[13px]"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent/20 font-mono text-[10px] text-accent">
                        {chip.n}
                      </span>
                      {chip.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        );

      default:
        return (
          <>
            <div className="flex shrink-0 items-center gap-4 border-b border-white/8 px-6 py-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-[13px] font-medium text-white/60">
                Production &amp; Ops
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-3.5 p-5 sm:p-7">
              {[
                {
                  title: "MySQL Schemas & Booking Logic",
                  sub: "Normalized databases, fare rules & CMS queries",
                  icon: Database,
                },
                {
                  title: "VPS CI/CD & Cloudflare",
                  sub: "cPanel/WHM, server setup & live deployments",
                  icon: Code2,
                },
                {
                  title: "Team Lead & Technical SEO",
                  sub: "Coordinating 4 specialists on 3 UK sites",
                  icon: Terminal,
                },
              ].map((item, rIdx) => {
                const Icon = item.icon;
                const enabled = routines[rIdx];
                return (
                  <div
                    key={item.title}
                    className="flex flex-1 items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3.5 sm:px-5"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                        <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[13px] font-medium text-white sm:text-[14px]">
                          {item.title}
                        </p>
                        <p className="text-[12px] text-white/50 sm:text-[13px]">{item.sub}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={`Toggle ${item.title}`}
                      onClick={() => toggleRoutine(rIdx)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
                        enabled ? "bg-accent" : "bg-white/15"
                      }`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                          enabled ? "translate-x-[22px]" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        );
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-20 relative mx-auto max-w-6xl px-4 pt-14 pb-6 sm:px-6 sm:py-20 lg:h-[480svh] lg:py-0"
    >
      {/* Sticky Desktop Viewport */}
      <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center">
        <div className="grid w-full items-center gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12">
          {/* Left Editorial Column + 1..4 Step List */}
          <div>
            <h2 className="max-w-3xl text-[clamp(2.125rem,4.2vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.04em] text-balance text-foreground">
              One developer for the full stack
            </h2>

            <ol className="mt-10 space-y-6">
              {ABOUT_STEPS.map((step, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <li key={step.num}>
                    <button
                      type="button"
                      onClick={() => jumpToCard(idx)}
                      className="group flex w-full items-start gap-5 text-left focus:outline-none"
                    >
                      <span
                        className={`mt-1 font-mono text-xs transition-colors duration-300 ${
                          isActive
                            ? "text-accent"
                            : "text-muted-foreground/50 group-hover:text-muted-foreground"
                        }`}
                      >
                        {step.num}
                      </span>

                      <div className="flex-1">
                        <h3
                          className={`text-lg font-medium tracking-[-0.02em] transition-colors duration-300 sm:text-xl ${
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground/55 group-hover:text-muted-foreground"
                          }`}
                        >
                          {step.heading}
                        </h3>

                        <div
                          className={`grid transition-all duration-300 ${
                            isActive
                              ? "mt-2 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <p className="overflow-hidden text-[14px] leading-relaxed text-muted-foreground">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right 3D Cylinder / Drum Card Deck matching Video */}
          <div>
            <div
              className="relative mx-auto h-[440px] max-h-[92svh] w-full max-w-[640px] overflow-hidden sm:h-[660px] lg:h-[680px] lg:[mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)] lg:[-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
              style={{
                perspective: "1400px",
              }}
            >
              {ABOUT_STEPS.map((step, idx) => {
                const delta = idx - progress;
                const absDelta = Math.abs(delta);
                const clamped = Math.max(-1.45, Math.min(1.45, delta));

                // Cylinder physics with clear vertical spacing so cards never intersect
                const rotateX = -clamped * 50;
                const translateY = clamped * 410;
                const scale = 1 - Math.min(absDelta, 1.35) * 0.12;
                const opacity =
                  absDelta > 1.35 ? 0 : Math.max(0.2, 1 - absDelta * 0.72);
                const zIndex = Math.round(30 - absDelta * 10);

                return (
                  <div
                    key={step.num}
                    style={{
                      zIndex,
                      opacity,
                      transform: `translate3d(0, calc(-50% + ${translateY}px), 0) rotateX(${rotateX}deg) scale(${scale})`,
                      transformOrigin: "center center",
                      pointerEvents: absDelta < 0.45 ? "auto" : "none",
                    }}
                    className="absolute inset-x-0 top-1/2 flex h-[420px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b0e0d] text-white shadow-2xl will-change-transform sm:h-[430px]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-accent/65 to-transparent"
                    />
                    {renderCardContent(idx)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
