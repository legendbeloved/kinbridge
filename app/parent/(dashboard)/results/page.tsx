"use client";

import { useParentStore } from "@/lib/parent-store";
import { demoStudents, demoResults, demoResultHistory } from "@/lib/demo-data";
import { ResultTrend } from "@/components/ResultTrend";
import { CbtRecorded } from "@/components/CbtRecorded";

const PARENT_PHONE = "9845012345";

export default function ParentResultsPage() {
  const { selectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((s) => s.parentPhone === PARENT_PHONE);
  const child = demoStudents.find((s) => s.id === selectedChildId) ?? myChildren[0]!;
  const results = demoResults[child.id];
  const history = demoResultHistory[child.id];
  const total = results?.reduce((sum, r) => sum + r.marks, 0) ?? 0;
  const totalMax = results?.reduce((sum, r) => sum + r.max, 0) ?? 0;

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="font-display font-semibold text-2xl">{child.firstName}&apos;s results</h1>

      {results ? (
        <div className="glass-panel p-6">
          <p className="text-sm text-ink/60 dark:text-mist/60 mb-4">Term 2 Mid-term</p>
          <div className="space-y-2 mb-4">
            {results.map((r) => (
              <div key={r.subject} className="flex justify-between text-sm">
                <span>{r.subject}</span>
                <span className="font-medium">{r.marks} / {r.max}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-display font-medium pt-3 border-t border-ink/10 dark:border-mist/10">
            <span>Total</span>
            <span className="text-marigold">{total} / {totalMax}</span>
          </div>
        </div>
      ) : (
        <p className="text-sm text-ink/50 dark:text-mist/50">No results published yet.</p>
      )}

      {history && <ResultTrend history={history} />}
      <CbtRecorded studentId={child.id} />
    </div>
  );
}
