import { demoStudents, demoOnlineClasses } from "@/lib/demo-data";

const STUDENT_ID = "s1";

export default function StudentOnlineClassesPage() {
  const student = demoStudents.find((s) => s.id === STUDENT_ID)!;
  const classes = demoOnlineClasses.filter((c) => c.className === `${student.className}-${student.section}`);

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Online classes</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">Join links go live a few minutes before each session.</p>
      <ul className="space-y-3">
        {classes.map((c) => (
          <li key={c.id} className="glass-panel p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium text-sm">{c.title}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{c.subject} · {c.teacherName}</p>
              <p className="text-xs font-mono text-bridgewater dark:text-bridgewaterDark mt-1">{c.scheduledAt}</p>
            </div>
            <a href={c.meetingUrl} className="text-xs px-3 py-1.5 rounded-full bg-marigold/20 text-marigold hover:bg-marigold/30 shrink-0">
              Join
            </a>
          </li>
        ))}
        {classes.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">Nothing scheduled for your section yet.</p>
        )}
      </ul>
    </div>
  );
}
