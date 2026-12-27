"use client";

import React, { useEffect, useRef, useState } from "react";
import { Moon, Palette, Sun, Check } from "lucide-react";
import { ACCENT_OPTIONS, useTheme } from "./ThemeProvider";

export function ThemeControls() {
  const { mode, accent, toggleMode, setAccent } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentAccent = ACCENT_OPTIONS.find((a) => a.id === accent) ?? ACCENT_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Accent color palette"
          className="absolute bottom-14 right-0 w-52 rounded-2xl border border-border bg-card/95 p-2 shadow-2xl backdrop-blur-xl"
        >
          <p className="px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Stage Accent
          </p>
          <ul className="space-y-0.5">
            {ACCENT_OPTIONS.map((option) => {
              const active = option.id === accent;
              return (
                <li key={option.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setAccent(option.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors ${
                      active
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 rounded-full border border-white/20"
                        style={{ backgroundColor: option.swatch }}
                        aria-hidden="true"
                      />
                      {option.label}
                    </span>
                    {active && <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Switch accent color"
        aria-expanded={open}
        className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur-xl transition-transform hover:scale-105 active:scale-95"
      >
        <Palette className="h-[18px] w-[18px]" aria-hidden="true" />
        <span
          className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 rounded-full border-2 border-card"
          style={{ backgroundColor: currentAccent.swatch }}
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onClick={toggleMode}
        aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-lg backdrop-blur-xl transition-transform hover:scale-105 active:scale-95"
      >
        {mode === "dark" ? (
          <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
        ) : (
          <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
