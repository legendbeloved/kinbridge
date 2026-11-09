"use client";

import { motion } from "framer-motion";

type GlassSealProps = {
  size?: number;
  glowing?: boolean;
  label?: string;
};

/**
 * The Glass Seal — Kinbridge's signature element.
 * Appears whenever something becomes officially verified/final:
 * a document generates, a fee clears, an admission is approved.
 * Not decorative — the glow is a deliberate trust signal.
 */
export function GlassSeal({ size = 96, glowing = true, label }: GlassSealProps) {
  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="inline-flex flex-col items-center gap-2"
      role="img"
      aria-label={label ?? "Kinbridge verified seal"}
    >
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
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
        <circle cx="60" cy="60" r="52" fill="url(#sealGlass)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="52" fill="url(#sealGlowGrad)" opacity="0.55" />
        <path
          d="M 24 74 Q 42 40 60 58 Q 78 40 96 74"
          fill="none"
          stroke="#E9A23B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <line x1="20" y1="82" x2="100" y2="82" stroke="#EEF2F6" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
        <line x1="42" y1="82" x2="42" y2="70" stroke="#EEF2F6" strokeWidth="2.5" opacity="0.6" />
        <line x1="78" y1="82" x2="78" y2="70" stroke="#EEF2F6" strokeWidth="2.5" opacity="0.6" />
      </svg>
      {label && <span className="text-xs font-medium text-bridgewater dark:text-bridgewaterDark">{label}</span>}
    </motion.div>
  );
}
