"use client";

import React, { useEffect, useRef } from "react";

export function CursorEffect() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return;

    const glow = glowRef.current;
    if (!glow) return;

    let targetX = -100;
    let targetY = -100;
    let glowX = -100;
    let glowY = -100;
    let visible = false;
    let rafId: number | null = null;

    const tick = () => {
      const dx = targetX - glowX;
      const dy = targetY - glowY;

      glowX += dx * 0.12;
      glowY += dy * 0.12;

      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        glowX = targetX;
        glowY = targetY;
        glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        glowX = targetX;
        glowY = targetY;
        visible = true;
        glow.style.opacity = "1";
      }

      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleLeave = () => {
      visible = false;
      glow.style.opacity = "0";
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave, {
      passive: true,
    });
    window.addEventListener("blur", handleLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--accent), transparent 94.5%) 0%, color-mix(in oklab, var(--accent), transparent 97.5%) 42%, transparent 70%)",
        }}
      />
    </div>
  );
}
