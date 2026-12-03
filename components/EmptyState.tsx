"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type EmptyAction = { label: string; href?: string; onClick?: () => void };

type EmptyStateProps = {
  title: string;
  body?: string;
  action?: EmptyAction;
  variant?: "empty" | "error";
};

/**
 * One component for the three states the brand guide specifies as in-voice.
 * Empty states say what will appear and how, never "No data found." Errors
 * use the warm Ember tone and always reassure that the user's work is safe.
 */
export function EmptyState({ title, body, action, variant = "empty" }: EmptyStateProps) {
  const isError = variant === "error";
  return (
    <div className="glass-panel p-6 text-center" role={isError ? "alert" : "status"}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.3,
          ease: [0.34, 1.56, 0.64, 1],
        }}
        className={`mx-auto mb-3 h-10 w-10 rounded-full border-2 ${isError ? "border-ember/50" : "border-ink/15 dark:border-mist/20"}`}
        aria-hidden="true"
      >
        <div className={`h-full w-full rounded-full ${isError ? "bg-ember/10" : "bg-ink/5 dark:bg-mist/5"}`} />
      </motion.div>
      <p className="font-display font-medium text-base">{title}</p>
      {body && <p className="text-sm text-ink/60 dark:text-mist/60 mt-1 max-w-md mx-auto">{body}</p>}
      {action && (
        <div className="mt-3">
          {action.href ? (
            <Link
              href={action.href}
              className={`inline-flex h-10 items-center px-4 rounded-md text-sm font-medium ${isError ? "bg-ember text-white" : "bg-bridgewater/10 text-bridgewater dark:text-bridgewaterDark"}`}
            >
              {action.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={action.onClick}
              className={`h-10 px-4 rounded-md text-sm font-medium ${isError ? "bg-ember text-white" : "bg-bridgewater/10 text-bridgewater dark:text-bridgewaterDark"}`}
            >
              {action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}