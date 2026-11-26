"use client";

type Row = { subject: string; yours: number; max: number; classAvg: number };

export function SubjectCompareBars({ rows }: { rows: Row[] }) {
  return (
    <div className="glass-panel p-5 space-y-4">
      <div>
        <p className="font-display font-medium">You vs class average</p>
        <p className="text-xs text-ink/50 dark:text-mist/50 mt-1">Latest term · demo cohort for your section</p>
      </div>
      {rows.map((row) => {
        const youPct = row.max ? Math.round((row.yours / row.max) * 100) : 0;
        const avgPct = row.max ? Math.round((row.classAvg / row.max) * 100) : 0;
        return (
          <div key={row.subject}>
            <p className="text-sm font-medium mb-2">{row.subject}</p>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span>You</span>
                <span>{youPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-ink/10 dark:bg-mist/10">
                <div className="h-full rounded-full bg-marigold" style={{ width: `${youPct}%` }} />
              </div>
              <div className="flex justify-between text-xs text-ink/60">
                <span>Class avg</span>
                <span>{avgPct}%</span>
              </div>
              <div className="h-2 rounded-full bg-ink/10 dark:bg-mist/10">
                <div className="h-full rounded-full bg-bridgewater/80" style={{ width: `${avgPct}%` }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
