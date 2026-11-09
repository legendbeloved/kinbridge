import { demoStudents, demoStudyMaterials } from "@/lib/demo-data";

const STUDENT_ID = "s1";

export default function StudentMaterialsPage() {
  const student = demoStudents.find((s) => s.id === STUDENT_ID)!;
  const materials = demoStudyMaterials.filter((m) => m.className === `${student.className}-${student.section}`);

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Study materials</h1>
      <ul className="space-y-3">
        {materials.map((m) => (
          <li key={m.id} className="glass-panel p-4">
            <div className="flex items-center justify-between mb-1">
              <p className="font-medium text-sm">{m.title}</p>
              <span className="text-xs text-bridgewater dark:text-bridgewaterDark">{m.subject}</span>
            </div>
            <p className="text-xs text-ink/60 dark:text-mist/60 mb-2">{m.description}</p>
            <div className="flex items-center justify-between text-xs">
              <a href={m.linkUrl} className="text-marigold hover:underline">Open →</a>
              <span className="text-ink/40 dark:text-mist/40">{m.postedBy} · {m.date}</span>
            </div>
          </li>
        ))}
        {materials.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">Nothing posted for your section yet.</p>
        )}
      </ul>
    </div>
  );
}
