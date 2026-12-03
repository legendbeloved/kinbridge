const stages = [
  {
    name: "Pre-Primary",
    grades: "Nursery – UKG",
    body: "Play-based learning built around motor skills, early language, and the routines that make Grade 1 feel familiar rather than sudden.",
  },
  {
    name: "Primary",
    grades: "Grades 1–5",
    body: "Core literacy and numeracy alongside EVS, art, and physical education, with a single class teacher as the consistent point of contact for parents.",
  },
  {
    name: "Middle School",
    grades: "Grades 6–8",
    body: "Subject-wise teaching begins in earnest — dedicated teachers for Math, Science, Social Studies, and languages, plus introductory computer science.",
  },
  {
    name: "Secondary",
    grades: "Grades 9–10",
    body: "CBSE board-aligned curriculum with structured exam preparation, culminating in the Class 10 board examinations.",
  },
  {
    name: "Senior Secondary",
    grades: "Grades 11–12",
    body: "Science, Commerce, and Humanities streams, each with elective subject combinations and dedicated career-guidance sessions.",
  },
];

export default function AcademicsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-4xl mb-3">Classes we offer</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-12 max-w-xl">
        One continuous CBSE curriculum from Nursery through Grade 12, structured so each stage
        prepares students for the next rather than starting over.
      </p>

      <div className="space-y-6">
        {stages.map((s, i) => (
          <div key={s.name} className="glass-panel p-6 flex gap-5">
            <span className="font-mono text-ink/30 dark:text-mist/30 text-lg pt-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <div className="flex items-baseline gap-3 mb-1.5">
                <h2 className="font-display font-medium text-xl">{s.name}</h2>
                <span className="text-xs font-mono text-bridgewater dark:text-bridgewaterDark">
                  {s.grades}
                </span>
              </div>
              <p className="text-sm text-ink/70 dark:text-mist/70">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
