"use client";

import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";

export type AttentionItem = {
  id: string;
  /** Short imperative title — what the person must do, not what the page is called. */
  title: string;
  detail: string;
  action: string;
  href: string;
};

/**
 * The role-aware home leads with what actually needs this person today.
 * Exactly one item gets the Marigold accent (the brand rule: one accent
 * moment per screen); everything else is a quiet, neutral secondary card.
 */
export function PriorityStack({ items, emptyBody }: { items: AttentionItem[]; emptyBody?: string }) {
  if (items.length === 0) {
    return (
      <div className="mb-6">
        <EmptyState
          title="Nothing needs you right now."
          body={emptyBody ?? "When there's something to act on, it shows up here the moment it's ready."}
        />
      </div>
    );
  }

  const first = items[0];
  if (!first) return null;
  const rest = items.slice(1);

  return (
    <section className="mb-6" aria-label="Needs you now">
      <Link
        href={first.href}
        className="glass-panel p-5 sm:p-6 block border border-bridgewater/20 hover:border-bridgewater focus-visible:ring-2 focus-visible:ring-bridgewater focus-visible:ring-offset-2"
      >
        <p className="text-[11px] uppercase tracking-wide text-bridgewater dark:text-bridgewaterDark font-medium mb-2">Needs you now</p>
        <p className="font-display font-medium text-lg">{first.title}</p>
        <p className="text-sm text-ink/70 dark:text-mist/70 mt-2 mb-4">{first.detail}</p>
        <span className="inline-flex h-11 items-center px-4 rounded-md bg-bridgewater/10 text-bridgewater dark:text-bridgewaterDark text-sm font-medium">
          {first.action}
        </span>
      </Link>

      {rest.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          {rest.map((item) => (
            <Link key={item.id} href={item.href} className="glass-panel p-5 block hover:border-ink/20 dark:hover:border-mist/20">
              <p className="font-display font-medium">{item.title}</p>
              <p className="text-sm text-ink/70 dark:text-mist/70 mt-2">{item.detail}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}