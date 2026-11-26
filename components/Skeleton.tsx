"use client";

import { motion } from "framer-motion";
import { GlassSeal } from "@/components/GlassSeal";

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-ink/10 dark:bg-mist/10 ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonList({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-2" aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="glass-panel p-4 flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Loading never spins generically — it uses the Seal's settle motion at
 * reduced scale, per the brand guide. The label is announced to readers.
 */
export function SealLoader({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12" role="status" aria-live="polite">
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 4 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1], repeat: Infinity, repeatType: "reverse", repeatDelay: 0.4 }}
      >
        <GlassSeal size={44} glowing />
      </motion.div>
      <p className="text-sm text-ink/50 dark:text-mist/50">{label}</p>
    </div>
  );
}
