import { demoStudents, demoTeachers, demoAttendanceSummary, demoResults } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function StudentProgressPage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const myStudents = demoStudents.filter((s) =>
    teacher.sectionsTeaching.includes(`${s.className}-${s.section}`)
  );

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-1">Student progress</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        Across the {teacher.sectionsTeaching.length} sections you teach.
      </p>

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3.5">Student</th>
              <th className="font-medium p-3.5">Class</th>
              <th className="font-medium p-3.5">Attendance</th>
              <th className="font-medium p-3.5">Latest {teacher.subject} mark</th>
            </tr>
          </thead>
          <tbody>
            {myStudents.map((s) => {
              const att = demoAttendanceSummary[s.id];
              const pct = att ? Math.round((att.present / att.total) * 100) : null;
              const mathMark = demoResults[s.id]?.find((r) => r.subject === teacher.subject);
              return (
                <tr key={s.id} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                  <td className="p-3.5 font-medium">{s.firstName} {s.lastName}</td>
                  <td className="p-3.5">{s.className}-{s.section}</td>
                  <td className="p-3.5">
                    {pct !== null ? (
                      <span className={pct < 85 ? "text-ember" : "text-sage dark:text-sageDark"}>{pct}%</span>
                    ) : "—"}
                  </td>
                  <td className="p-3.5">{mathMark ? `${mathMark.marks}/${mathMark.max}` : "Not yet recorded"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
