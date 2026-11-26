"use client";

import { GlassSeal } from "@/components/GlassSeal";

type SealConfirmProps = {
  title: string;
  body?: string;
  /** Short word under the seal, e.g. "Saved", "Posted", "Approved". */
  label?: string;
  undo?: { label?: string; onUndo: () => void };
};

/**
 * A sealed confirmation: the Glass Seal, the sentence that says what was just
 * made final, and a way back if it was a mistake. Every screen that finalises
 * something uses this, so the seal reads the same wherever it appears.
 */
export function SealConfirm({ title, body, label = "Sealed", undo }: SealConfirmProps) {
  return (
    <div className="glass-panel p-5 flex items-start gap-4" role="status" aria-live="polite">
      <GlassSeal size={56} label={label} />
      <div className="min-w-0">
        <p className="font-display font-medium">{title}</p>
        {body && <p className="text-sm text-ink/60 dark:text-mist/60">{body}</p>}
        {undo && (
          <button
            type="button"
            onClick={undo.onUndo}
            className="mt-3 h-9 px-3 rounded-md border border-ink/20 dark:border-mist/20 text-xs font-medium"
          >
            {undo.label ?? "Undo"}
          </button>
        )}
      </div>
    </div>
  );
}
