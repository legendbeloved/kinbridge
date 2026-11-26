"use client";

import { useExperience, type FeedbackEntry } from "@/lib/experience";
import { EmptyState } from "@/components/EmptyState";

const KIND_STYLE: Record<FeedbackEntry["kind"], string> = {
  idea: "bg-bridgewater/15 text-bridgewater dark:text-bridgewaterDark",
  problem: "bg-ember/15 text-ember",
  praise: "bg-sage/15 text-sage dark:text-sageDark",
};

const KIND_LABEL: Record<FeedbackEntry["kind"], string> = {
  idea: "Idea",
  problem: "Problem",
  praise: "Praise",
};

export default function AdminFeedbackPage() {
  const feedback = useExperience((state) => state.feedback);
  const resolveFeedback = useExperience((state) => state.resolveFeedback);
  const open = feedback.filter((item) => !item.resolved);

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Feedback</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
        What people sent from inside the app. {open.length === 0 ? "Everything is dealt with." : `${open.length} still open.`}
      </p>

      {feedback.length === 0 ? (
        <EmptyState
          title="No feedback yet"
          body="Ideas, problems, and praise sent from any dashboard land here, with the page they came from."
        />
      ) : (
        <ul className="space-y-3">
          {feedback.map((item) => (
            <li key={item.id} className={`glass-panel p-4 ${item.resolved ? "opacity-60" : ""}`}>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded ${KIND_STYLE[item.kind]}`}>
                  {KIND_LABEL[item.kind]}
                </span>
                <span className="text-xs font-mono text-ink/50 dark:text-mist/50">{item.at}</span>
                {item.resolved && <span className="text-[10px] text-sage">· resolved</span>}
              </div>
              <p className="mt-2">{item.message}</p>
              <div className="flex items-center justify-between gap-3 mt-3">
                <span className="text-xs text-ink/50 dark:text-mist/50">{item.page} · {item.role}</span>
                <button
                  type="button"
                  onClick={() => resolveFeedback(item.id, !item.resolved)}
                  className="text-sm text-bridgewater dark:text-bridgewaterDark underline min-h-11"
                >
                  {item.resolved ? "Reopen" : "Mark resolved"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
