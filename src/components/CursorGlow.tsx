"use client";

import { useEffect, useRef } from "react";

/**
 * Soft ambient glow that follows the cursor (desktop only).
 * One fixed div, transform-only updates via rAF — GPU cheap.
 * Disabled on touch devices and when user prefers reduced motion.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on devices with a fine pointer (mouse), skip touch + reduced motion
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const glow = glowRef.current;
    if (!glow) return;

    let raf = 0;
    let targetX = -600;
    let targetY = -600;
    let x = targetX;
    let y = targetY;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.style.opacity = "1"; // fade in on first mouse move
    };

    const tick = () => {
      // ease toward cursor for a smooth trailing feel
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      glow.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[3] hidden [@media(pointer:fine)]:block h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-1000"
      style={{
        background:
          "radial-gradient(circle, rgba(34,211,238,0.07) 0%, rgba(139,92,246,0.05) 35%, transparent 65%)",
      }}
    />
  );
}
