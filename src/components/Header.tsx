"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Let's Connect", href: "#connect" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <a
        href="#main-content"
        className="visually-hidden pointer-events-auto rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        {/* Left Brand Pill */}
        <a
          href="#stage"
          className="pointer-events-auto flex h-[46px] items-center gap-2.5 rounded-full border border-white/10 bg-nav/90 px-4 text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:bg-nav active:scale-[0.98]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-accent"
          >
            <path
              d="M12 3a9 9 0 1 0 9 9"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="17.5" cy="6.5" r="2" fill="currentColor" />
          </svg>
          <span className="text-[14px] font-medium tracking-[-0.01em]">
            {DEVELOPER_PROFILE.brandName}
          </span>
          <span
            className={`hidden overflow-hidden whitespace-nowrap text-[13px] text-white/60 transition-all duration-300 sm:inline-block ${
              scrolled ? "max-w-0 opacity-0" : "max-w-[220px] pl-1 opacity-100"
            }`}
          >
            <span className="mr-2 text-white/25">|</span>
            {DEVELOPER_PROFILE.tagline}
          </span>
        </a>

        {/* Right Action Cluster */}
        <div ref={menuRef} className="pointer-events-auto relative flex items-center gap-2">
          <a
            href="#connect"
            className="hidden h-[46px] items-center rounded-full border border-white/10 bg-nav/90 px-5 text-[14px] font-medium text-white shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-nav active:scale-[0.97] sm:inline-flex"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="flex h-[46px] w-[62px] flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-nav/90 text-white shadow-lg backdrop-blur-xl transition-all duration-200 hover:bg-nav active:scale-[0.97]"
          >
            <span
              className={`block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
                menuOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-current transition-transform duration-200 ${
                menuOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </button>

          {menuOpen && (
            <nav
              aria-label="Primary"
              className="absolute right-0 top-14 w-60 rounded-2xl border border-white/12 bg-nav/95 p-2 text-white shadow-2xl backdrop-blur-xl"
            >
              <ul className="space-y-0.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[14px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
