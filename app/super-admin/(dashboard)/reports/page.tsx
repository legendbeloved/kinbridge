import { demoSchools } from "@/lib/demo-data";

export default function SuperAdminReportsPage() {
  const active = demoSchools.filter((s) => s.status === "approved");
  const totalStudents = active.reduce((sum, s) => sum + s.studentCount, 0);
  const byBoard = active.reduce<Record<string, number>>((acc, s) => {
    acc[s.boardType] = (acc[s.boardType] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Reports</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">Aggregated across every active school.</p>

      <h2 className="font-display font-medium text-lg mb-3">Students by school</h2>
      <div className="glass-panel p-5 mb-8">
        <div className="space-y-3">
          {active.map((s) => {
            const pct = totalStudents > 0 ? Math.round((s.studentCount / totalStudents) * 100) : 0;
            return (
              <div key={s.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{s.name}</span>
                  <span className="font-medium">{s.studentCount.toLocaleString("en-IN")}</span>
                </div>
                <div className="h-1.5 rounded-full bg-ink/5 dark:bg-mist/10 overflow-hidden">
                  <div className="h-full bg-marigold rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between text-sm font-display font-medium pt-4 mt-4 border-t border-ink/10 dark:border-mist/10">
          <span>Total</span>
          <span>{totalStudents.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <h2 className="font-display font-medium text-lg mb-3">Schools by board</h2>
      <div className="glass-panel p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(byBoard).map(([board, count]) => (
          <div key={board} className="text-center">
            <p className="font-display font-semibold text-xl">{count}</p>
            <p className="text-xs text-ink/60 dark:text-mist/60">{board}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-ink/50 dark:text-mist/50 mt-6">
        Fee-collection, attendance-average, and revenue reports become meaningful once real
        school data flows through Supabase — this view is structured to expand into those the
        same way, without a redesign.
      </p>
    </div>
  );
}
