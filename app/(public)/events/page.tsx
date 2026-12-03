const upcoming = [
  { date: "14 Aug 2026", title: "Independence Day assembly", body: "Flag hoisting at 8:00 AM, followed by house performances on the main ground." },
  { date: "22 Aug 2026", title: "Inter-house sports trials", body: "Trials for the annual athletics meet — Grades 6 and above, sports uniform required." },
];

const past = [
  { date: "5 Jun 2026", title: "Annual Day 2026", body: "This year's theme, 'Roots and Wings', featured performances from every grade and closed with the Grade 12 farewell." },
  { date: "22 Apr 2026", title: "Science exhibition", body: "Grades 8–10 presented 34 projects to a panel of judges from two local colleges." },
  { date: "10 Feb 2026", title: "Annual sports meet", body: "Blue House retained the trophy for the second year running." },
];

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-4xl mb-3">Events &amp; gallery</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-12 max-w-xl">
        What&apos;s coming up, and a look back at this year so far. Full photo galleries are
        shared with parents on the school WhatsApp channel after each event.
      </p>

      <h2 className="font-display font-medium text-xl mb-4">Upcoming</h2>
      <div className="space-y-4 mb-12">
        {upcoming.map((e) => (
          <div key={e.title} className="glass-panel p-5 border-marigold/30">
            <p className="font-mono text-xs text-marigold mb-1.5">{e.date}</p>
            <h3 className="font-display font-medium mb-1">{e.title}</h3>
            <p className="text-sm text-ink/70 dark:text-mist/70">{e.body}</p>
          </div>
        ))}
      </div>

      <h2 className="font-display font-medium text-xl mb-4">Past events</h2>
      <div className="space-y-4">
        {past.map((e) => (
          <div key={e.title} className="glass-panel p-5 opacity-90">
            <p className="font-mono text-xs text-ink/50 dark:text-mist/50 mb-1.5">{e.date}</p>
            <h3 className="font-display font-medium mb-1">{e.title}</h3>
            <p className="text-sm text-ink/70 dark:text-mist/70">{e.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
