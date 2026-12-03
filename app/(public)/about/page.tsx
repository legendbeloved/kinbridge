import { GlassSeal } from "@/components/GlassSeal";

const facts = [
  { label: "Founded", value: "2004" },
  { label: "Board", value: "CBSE" },
  { label: "Students", value: "600+" },
  { label: "Faculty", value: "42" },
];

const facilities = [
  "Science and computer labs across Grades 6–12",
  "A 12,000-volume library with a reading corner for Primary students",
  "Full-size sports ground plus an indoor badminton court",
  "An auditorium seating 400, used for Annual Day and inter-house events",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-4xl leading-tight mb-4">
        Twenty years of getting the fundamentals right.
      </h1>
      <p className="text-ink/70 dark:text-mist/70 text-md mb-10 max-w-xl">
        Kinbridge Demo School opened in 2004 with 40 students and one shared belief: that a
        school earns trust in small, daily ways — a returned phone call, a result posted on time,
        a fee receipt that&apos;s never in question.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {facts.map((f) => (
          <div key={f.label} className="glass-panel p-4 text-center">
            <p className="font-display font-semibold text-2xl text-marigold">{f.value}</p>
            <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">{f.label}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel p-6 mb-12 flex gap-5 items-start">
        <GlassSeal size={56} glowing={false} />
        <div>
          <p className="text-md italic mb-3">
            &ldquo;We&apos;re not trying to be the biggest school in the city. We&apos;re trying to
            be the one where a parent never has to wonder what&apos;s going on with their
            child.&rdquo;
          </p>
          <p className="text-sm font-medium">Kavitha Nair</p>
          <p className="text-xs text-ink/60 dark:text-mist/60">Principal, Kinbridge Demo School</p>
        </div>
      </div>

      <h2 className="font-display font-medium text-2xl mb-4">On campus</h2>
      <ul className="space-y-3">
        {facilities.map((f) => (
          <li key={f} className="flex gap-3 text-sm text-ink/80 dark:text-mist/80">
            <span className="text-marigold mt-0.5">—</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
