import Link from "next/link";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { demoNotices } from "@/lib/demo-data";

const capabilities = [
  {
    title: "Every certificate, QR-verified",
    body: "Scan any document Kinbridge issues and confirm it's real in seconds — no phone call to the office.",
  },
  {
    title: "Notices land on WhatsApp",
    body: "Not another app to remember to open. Fee reminders, results, and homework arrive where parents already look.",
  },
  {
    title: "One login, the right view",
    body: "Admins, teachers, parents, and students each see exactly what's theirs — nothing more, nothing less.",
  },
];

const notices = demoNotices.slice(0, 3);

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* HERO */}
      <section className="relative pt-8 sm:pt-16 pb-12 sm:pb-24 grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
        <div>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-[-0.02em]">
            Every school record,
            <br />
            <span className="text-marigold pl-0 sm:pl-6 md:pl-10 inline-block">kept in the loop.</span>
          </h1>
          <p className="mt-6 text-base sm:text-md text-ink/70 dark:text-mist/70 max-w-md">
            Kinbridge Demo School&apos;s admissions, results, and fee receipts — verified the
            moment they&apos;re issued, sent straight to the WhatsApp you already check.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/admissions"><Button size="lg" className="w-full sm:w-auto">Start an admission</Button></Link>
            <Link href="/verify"><Button size="lg" variant="secondary" className="w-full sm:w-auto">Verify a document</Button></Link>
          </div>
        </div>

        <div className="relative sm:h-80 md:h-96 sm:overflow-hidden">
          <div className="glass-panel grain relative sm:absolute sm:inset-x-4 sm:top-0 sm:rotate-[4deg] p-4 sm:p-5">
            <p className="font-mono text-xs text-bridgewater dark:text-bridgewaterDark mb-3">
              MARKSHEET · TERM 2 · GRADE 8-A
            </p>
            <div className="space-y-1.5 text-sm font-body">
              <div className="flex justify-between gap-3"><span>Mathematics</span><span className="font-medium">88 / 100</span></div>
              <div className="flex justify-between gap-3"><span>Science</span><span className="font-medium">91 / 100</span></div>
              <div className="flex justify-between gap-3"><span>English</span><span className="font-medium">85 / 100</span></div>
            </div>
            <div className="mt-4 flex justify-end sm:absolute sm:-bottom-6 sm:-right-4 sm:mt-0">
              <GlassSeal size={64} label="Verified" />
            </div>
          </div>
          <div className="glass-panel relative mt-3 w-full max-w-[16rem] p-3 sm:absolute sm:left-0 sm:bottom-0 sm:mt-0 sm:w-40 sm:-rotate-[3deg]">
            <p className="text-[10px] text-ink/50 dark:text-mist/50 mb-1">WhatsApp</p>
            <p className="text-xs bg-sage/20 rounded-md p-2 leading-snug">
              Aisha&apos;s Term 2 marksheet is ready — verified &amp; attached. 🎓
            </p>
          </div>
        </div>
      </section>

      {/* CAPABILITIES — named, not vanity stats */}
      <section className="grid md:grid-cols-3 gap-6 py-12 border-t border-ink/10 dark:border-mist/10">
        {capabilities.map((c) => (
          <div key={c.title}>
            <h3 className="font-display font-medium text-lg mb-2">{c.title}</h3>
            <p className="text-sm text-ink/70 dark:text-mist/70">{c.body}</p>
          </div>
        ))}
      </section>

      {/* NOTICES PREVIEW */}
      <section className="py-12 border-t border-ink/10 dark:border-mist/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-medium text-2xl">Recent notices</h2>
          <Link href="/notices" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
            View all
          </Link>
        </div>
        <ul className="divide-y divide-ink/10 dark:divide-mist/10">
          {notices.map((n) => (
            <li key={n.title} className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3 text-sm">
              <span className="font-mono text-ink/50 dark:text-mist/50 sm:w-24 shrink-0">{n.date}</span>
              <span>{n.title}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-ink/10 dark:border-mist/10 text-center">
        <h2 className="font-display font-medium text-2xl mb-3">Ready to apply?</h2>
        <p className="text-ink/70 dark:text-mist/70 mb-6">Admissions for the next academic year are open.</p>
        <Link href="/admissions"><Button size="lg">Start an admission</Button></Link>
      </section>
    </div>
  );
}
