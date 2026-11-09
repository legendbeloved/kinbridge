import { demoBehaviorRecords } from "@/lib/demo-data";

const STUDENT_ID = "s1";

export default function StudentBehaviorPage() {
  const records = demoBehaviorRecords.filter((r) => r.studentId === STUDENT_ID);
  const total = records.reduce((sum, r) => sum + r.points, 0);

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-6">Behavior &amp; merit</h1>

      <div className="glass-panel p-6 mb-6 text-center">
        <p className={`font-display font-semibold text-5xl mb-1 ${total >= 0 ? "text-marigold" : "text-ember"}`}>
          {total > 0 ? "+" : ""}{total}
        </p>
        <p className="text-sm text-ink/60 dark:text-mist/60">Points this term</p>
      </div>

      <ul className="space-y-3">
        {records.map((r) => (
          <li key={r.id} className="glass-panel p-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm">{r.description}</p>
              <p className="text-xs text-ink/40 dark:text-mist/40 mt-1">{r.recordedBy} · {r.date}</p>
            </div>
            <span className={`text-sm font-medium shrink-0 ${r.type === "merit" ? "text-sage dark:text-sageDark" : "text-ember"}`}>
              {r.points > 0 ? "+" : ""}{r.points}
            </span>
          </li>
        ))}
        {records.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">Nothing on record yet.</p>
        )}
      </ul>
    </div>
  );
}
