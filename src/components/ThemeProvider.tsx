"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type ThemeMode = "dark" | "light";
export type AccentPalette = "jade" | "ember" | "rose" | "sky" | "graphite";

export const ACCENT_OPTIONS: {
  id: AccentPalette;
  label: string;
  swatch: string;
}[] = [
  { id: "jade", label: "Aurora green", swatch: "#52e5ab" },
  { id: "ember", label: "Warm orange", swatch: "#ff8a4c" },
  { id: "rose", label: "Pink and coral", swatch: "#ff6f9c" },
  { id: "sky", label: "Night blue", swatch: "#5c9dff" },
  { id: "graphite", label: "Monochrome", swatch: "#cfcfcb" },
];

interface ThemeContextValue {
  mode: ThemeMode;
  accent: AccentPalette;
  toggleMode: () => void;
  setAccent: (accent: AccentPalette) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const listeners = new Set<() => void>();
function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function notify() {
  listeners.forEach((cb) => cb());
}

function getModeSnapshot(): ThemeMode {
  const saved = localStorage.getItem("portfolio-theme");
  return saved === "light" || saved === "dark" ? saved : "dark";
}

function getAccentSnapshot(): AccentPalette {
  const saved = localStorage.getItem("portfolio-accent") as AccentPalette | null;
  return saved && ACCENT_OPTIONS.some((a) => a.id === saved) ? saved : "jade";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore<ThemeMode>(
    subscribe,
    getModeSnapshot,
    () => "dark"
  );
  const accent = useSyncExternalStore<AccentPalette>(
    subscribe,
    getAccentSnapshot,
    () => "jade"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    document.documentElement.setAttribute("data-accent", accent);
  }, [mode, accent]);

  const toggleMode = () => {
    const next: ThemeMode = mode === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next);
    notify();
  };

  const setAccent = (nextAccent: AccentPalette) => {
    localStorage.setItem("portfolio-accent", nextAccent);
    notify();
  };

  return (
    <ThemeContext.Provider value={{ mode, accent, toggleMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
