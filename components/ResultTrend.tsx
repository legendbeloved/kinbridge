import type { HistoricalResult } from "@/lib/demo-data";

export function ResultTrend({ history }: { history: HistoricalResult[] }) {
  const exams = Array.from(new Set(history.map((h) => h.examName)));
  if (exams.length < 2) return null;
  const earlier = exams[0]!;
  const later = exams[1]!;
  const subjects = Array.from(new Set(history.map((h) => h.subject)));

  return (
    <div className="glass-panel p-5">
      <p className="text-sm font-medium mb-3">
        Trend: {earlier} <span className="text-ink/40 dark:text-mist/40">→</span> {later}
      </p>
      <div className="space-y-2">
        {subjects.map((subject) => {
          const early = history.find((h) => h.examName === earlier && h.subject === subject);
          const late = history.find((h) => h.examName === later && h.subject === subject);
          if (!early || !late) return null;
          const delta = late.marks - early.marks;
          return (
            <div key={subject} className="flex items-center justify-between text-sm">
              <span>{subject}</span>
              <span className="flex items-center gap-2">
                <span className="text-ink/40 dark:text-mist/40 text-xs">{early.marks} → {late.marks}</span>
                <span className={`font-medium ${delta > 0 ? "text-sage dark:text-sageDark" : delta < 0 ? "text-ember" : "text-ink/40 dark:text-mist/40"}`}>
                  {delta > 0 ? "↑" : delta < 0 ? "↓" : "–"}
                  {delta !== 0 ? ` ${Math.abs(delta)}` : ""}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
