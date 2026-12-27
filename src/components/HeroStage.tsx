"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function HeroStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const auroraWrapRef = useRef<HTMLDivElement>(null);
  const heroGridRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let inside = false;
    let sTargetX = 0;
    let sTargetY = 0;
    let sCurX = 0;
    let sCurY = 0;
    let normTargetX = 0;
    let normTargetY = 0;
    let normCurX = 0;
    let normCurY = 0;
    let rafId: number | null = null;

    const render = () => {
      sCurX += (sTargetX - sCurX) * 0.14;
      sCurY += (sTargetY - sCurY) * 0.14;
      normCurX += (normTargetX - normCurX) * 0.08;
      normCurY += (normTargetY - normCurY) * 0.08;

      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = inside ? "1" : "0";
        spotlightRef.current.style.background = `radial-gradient(500px circle at ${sCurX}px ${sCurY}px, color-mix(in oklab, var(--accent), transparent 88%) 0%, transparent 70%)`;
      }

      if (heroGridRef.current) {
        heroGridRef.current.style.opacity = inside ? "0.42" : "0";
        const gMask = `radial-gradient(320px circle at ${sCurX}px ${sCurY}px, black 0%, rgba(0,0,0,0.3) 52%, transparent 100%)`;
        heroGridRef.current.style.maskImage = gMask;
        heroGridRef.current.style.webkitMaskImage = gMask;
      }

      if (auroraWrapRef.current) {
        auroraWrapRef.current.style.transform = `translate3d(${normCurX * -24}px, ${normCurY * -16}px, 0)`;
      }

      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `translate3d(${normCurX * 16}px, 0, 0)`;
      }

      const moving =
        Math.abs(sTargetX - sCurX) > 0.3 ||
        Math.abs(sTargetY - sCurY) > 0.3 ||
        Math.abs(normTargetX - normCurX) > 0.002 ||
        Math.abs(normTargetY - normCurY) > 0.002;

      if (moving) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const wake = () => {
      if (rafId === null) rafId = requestAnimationFrame(render);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      sTargetX = e.clientX - rect.left;
      sTargetY = e.clientY - rect.top;
      normTargetX = sTargetX / Math.max(rect.width, 1) - 0.5;
      normTargetY = sTargetY / Math.max(rect.height, 1) - 0.5;

      if (!inside) {
        sCurX = sTargetX;
        sCurY = sTargetY;
        inside = true;
      }
      wake();
    };

    const handleLeave = () => {
      inside = false;
      normTargetX = 0;
      normTargetY = 0;
      wake();
    };

    section.addEventListener("pointermove", handleMove, { passive: true });
    section.addEventListener("pointerleave", handleLeave, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      section.removeEventListener("pointermove", handleMove);
      section.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <section
      id="stage"
      ref={sectionRef}
      className="relative flex min-h-[70svh] flex-col justify-center overflow-hidden rounded-b-[36px] border-b border-stage-ink/10 pt-36 pb-40 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] sm:min-h-[92svh] sm:rounded-b-[48px] sm:pt-32 sm:pb-48"
      style={{
        background:
          "linear-gradient(180deg, var(--stage-base) 0%, color-mix(in oklab, var(--stage-mid), var(--stage-floor) 58%) 55%, var(--stage-floor) 100%)",
      }}
    >
      {/* Flowing Ambient Aurora Silk Waves */}
      <div
        ref={auroraWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        <div
          className="animate-aurora-a absolute -top-[28%] left-[8%] h-[68%] w-[84%] rounded-[50%] opacity-65 blur-[95px] dark:opacity-55"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 45%, color-mix(in oklab, var(--stage-glow), white 14%) 0%, color-mix(in oklab, var(--stage-mid), transparent 15%) 52%, transparent 82%)",
          }}
        />
        <div
          className="animate-aurora-b absolute -top-[18%] -right-[10%] h-[58%] w-[64%] rounded-[50%] opacity-45 blur-[110px] dark:opacity-40"
          style={{
            background:
              "radial-gradient(55% 55% at 50% 50%, color-mix(in oklab, var(--accent), transparent 35%) 0%, transparent 78%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--stage-floor), transparent 65%) 55%, color-mix(in oklab, var(--stage-floor), black 12%) 100%)",
          }}
        />
      </div>

      {/* Subtle Cursor Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
      />

      {/* Subtle Cursor-Revealed Engineering Dot Grid */}
      <div
        ref={heroGridRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in oklab, var(--stage-ink), transparent 58%) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Centered Minimal Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        <p className="animate-hero-enter inline-flex items-center gap-2 text-[15px] font-medium text-stage-ink/85 sm:text-[17px]">
          <span>Hey</span>
          <span className="animate-gentle-wave" aria-hidden="true">
            👋
          </span>
          <span>, I&apos;m {DEVELOPER_PROFILE.fullName.split(" ")[0]}</span>
        </p>

        <h1
          className="animate-hero-enter mx-auto mt-4 max-w-[16ch] text-[clamp(2.8rem,6.4vw,5.6rem)] font-medium leading-[1.03] tracking-[-0.045em] text-balance text-stage-ink"
          style={{ animationDelay: "90ms" }}
        >
          Full stack developer
          <span className="block text-stage-ink/55">building for the web.</span>
        </h1>

        <p
          className="animate-hero-enter mx-auto mt-6 max-w-[36rem] text-[15px] leading-relaxed text-pretty text-stage-ink/70 sm:text-[17px]"
          style={{ animationDelay: "180ms" }}
        >
          Hyderabad-based engineer with 2+ years shipping booking platforms,
          custom CMSs, and live UK travel websites with Laravel, Next.js,
          Node.js &amp; MySQL.
        </p>

        {/* Minimal CTA Row */}
        <div
          className="animate-hero-enter mt-8 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "260ms" }}
        >
          <a
            href="#connect"
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-stage-ink px-6 text-[14px] font-medium text-stage-floor shadow-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Contact</span>
          </a>

          <a
            href="#projects"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-stage-ink/15 bg-stage-ink/[0.06] px-6 text-[14px] font-medium text-stage-ink backdrop-blur-md transition-all duration-200 hover:border-stage-ink/30 hover:bg-stage-ink/[0.12] active:scale-[0.98]"
          >
            <span>View My Work</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Quiet Metadata & Social Links */}
        <div
          className="animate-hero-enter mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[13px] text-stage-ink/55"
          style={{ animationDelay: "340ms" }}
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            {DEVELOPER_PROFILE.availability}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {DEVELOPER_PROFILE.location}
          </span>
          <div className="flex items-center gap-3">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile — Hussain-Fazle"
              className="text-stage-ink/60 transition-colors hover:text-stage-ink"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile — fazle-hussain"
              className="text-stage-ink/60 transition-colors hover:text-stage-ink"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Giant Bottom-Cropped Name Wordmark (matching reference) */}
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[0.06em] flex select-none justify-center overflow-hidden will-change-transform"
      >
        <span className="text-[28vw] font-medium leading-[0.76] tracking-[-0.055em] text-stage-ink/[0.11] sm:text-[24vw] lg:text-[21vw]">
          Fazle
        </span>
      </div>
    </section>
  );
}
