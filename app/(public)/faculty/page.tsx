const avatarColors = ["bg-marigold", "bg-bridgewater", "bg-sage", "bg-ember"];

const faculty = [
  { name: "Kavitha Nair", role: "Principal", subject: "School Leadership", years: 18 },
  { name: "Rohan Mehta", role: "Senior Teacher", subject: "Mathematics", years: 12 },
  { name: "Fatima Sheikh", role: "Senior Teacher", subject: "Science", years: 9 },
  { name: "Arjun Desai", role: "Teacher", subject: "Social Studies", years: 6 },
  { name: "Priya Iyer", role: "Teacher", subject: "English", years: 7 },
  { name: "Suresh Kumar", role: "Teacher", subject: "Computer Science", years: 5 },
  { name: "Meera Pillai", role: "Teacher", subject: "Hindi & Sanskrit", years: 11 },
  { name: "Daniel Thomas", role: "Sports Coordinator", subject: "Physical Education", years: 8 },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export default function FacultyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display font-semibold text-4xl mb-3">Meet the faculty</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-12 max-w-xl">
        Every section has one class teacher as a consistent point of contact, backed by subject
        specialists from Grade 6 onward.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
        {faculty.map((f, i) => (
          <div key={f.name} className="glass-panel p-5 text-center">
            <div
              className={`h-14 w-14 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-display font-medium ${
                avatarColors[i % avatarColors.length]
              }`}
            >
              {initials(f.name)}
            </div>
            <p className="font-medium text-sm">{f.name}</p>
            <p className="text-xs text-bridgewater dark:text-bridgewaterDark">{f.subject}</p>
            <p className="text-xs text-ink/50 dark:text-mist/50 mt-1">
              {f.role} · {f.years} yrs
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
