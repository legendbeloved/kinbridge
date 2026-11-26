"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

/**
 * The Glass Seal â€” Kinbridge's signature element.
 * Appears whenever something becomes officially verified/final:
 * a document generates, a fee clears, an admission is approved.
 * Not decorative â€” the glow is a deliberate trust signal.
 * 
 * Sizes: inline (28px), success toast (40px), document overlay (large)
 * Animation: spring settle under normal conditions, fade under prefers-reduced-motion
 * Never decorative â€” if it appears, something real happened.
 */
type GlassSealSize = "inline" | "toast" | "document";

type GlassSealProps = {
  size?: GlassSealSize | number;
  glowing?: boolean;
  label?: string;
  /** Force reduced-motion fade animation (overrides prefers-reduced-motion for testing) */
  reducedMotion?: boolean;
};

/**
 * Default sizes per the brand guide:
 * - inline: 28px â€” appears in tables, buttons, inline feedback
 * - toast: 40px â€” appears in success toasts
 * - document: large (96px+) â€” appears on document overlays and verification portal
 */
const SIZE_DEFAULTS: Record<GlassSealSize, number> = {
  inline: 28,
  toast: 40,
  document: 96,
};

/**
 * Get the size based on the prop or default, respecting reduced-motion
 */
function getSealSize(size: GlassSealSize | number | undefined, reducedMotion: boolean): number {
  if (typeof size === "number") return size;
  if (reducedMotion) {
    // Under reduced motion, use a smaller, non-animating size
    return (size ? SIZE_DEFAULTS[size] : undefined) ?? 28;
  }
  return (size ? SIZE_DEFAULTS[size] : undefined) ?? 96;
}

export function GlassSeal({
  size = "toast",
  glowing = true,
  label,
  reducedMotion = false,
}: GlassSealProps) {
  // Detect actual prefers-reduced-motion (client-side only)
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mq.matches);
    const listener = () => setIsReducedMotion(mq.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  // Use the detected reduced-motion if the prop isn't explicitly set
  const effectiveReducedMotion = reducedMotion || isReducedMotion;
  const sealSize = getSealSize(size, effectiveReducedMotion);

  // Determine animation: fade under reduced motion, spring settle otherwise
  const animationProps = effectiveReducedMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }
    : { initial: { scale: 0.7, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } };

  return (
    <motion.div
      initial={animationProps.initial}
      animate={animationProps.animate}
      transition={animationProps.transition}
      className="inline-flex flex-col items-center gap-2"
      role="img"
      aria-label={label ?? "Kinbridge verified seal"}
    >
      <svg width={sealSize} height={sealSize} viewBox="0 0 120 120" fill="none">
        <defs>
          <linearGradient id="sealGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A6F73" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#16202C" stopOpacity="0.92" />
          </linearGradient>
          <radialGradient id="sealGlowGrad" cx="50%" cy="55%" r="60%">
            <stop offset="0%" stopColor="#E9A23B" stopOpacity={glowing ? 0.85 : 0.3} />
            <stop offset="100%" stopColor="#E9A23B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={sealSize / 2} cy={sealSize / 2} r={(sealSize * 44) / 96} fill="url(#sealGlass)" stroke="rgba(255,255,255,0.28)" strokeWidth={(sealSize * 1.5) / 96} />
        <circle cx={sealSize / 2} cy={sealSize / 2} r={(sealSize * 44) / 96} fill="url(#sealGlowGrad)" opacity={glowing ? 0.55 : 0} />
        <path
          d="M 24 74 Q 42 40 60 58 Q 78 40 96 74"
          fill="none"
          stroke="#E9A23B"
          strokeWidth={(sealSize * 4.5) / 96}
          strokeLinecap="round"
        />
        <line
          x1={(sealSize * 20) / 96}
          y1={(sealSize * 82) / 96}
          x2={(sealSize * 100) / 96}
          y2={(sealSize * 82) / 96}
          stroke="#EEF2F6"
          strokeWidth={(sealSize * 3) / 96}
          strokeLinecap="round"
          opacity={0.9}
        />
        <line
          x1={(sealSize * 42) / 96}
          y1={(sealSize * 82) / 96}
          x2={(sealSize * 42) / 96}
          y2={(sealSize * 70) / 96}
          stroke="#EEF2F6"
          strokeWidth={(sealSize * 2.5) / 96}
          strokeLinecap="round"
          opacity={0.6}
        />
        <line
          x1={(sealSize * 78) / 96}
          y1={(sealSize * 82) / 96}
          x2={(sealSize * 78) / 96}
          y2={(sealSize * 70) / 96}
          stroke="#EEF2F6"
          strokeWidth={(sealSize * 2.5) / 96}
          strokeLinecap="round"
          opacity={0.6}
        />
      </svg>
      {label && <span className="text-xs font-medium text-bridgewater dark:text-bridgewaterDark">{label}</span>}
    </motion.div>
  );
}