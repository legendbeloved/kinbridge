import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { Button } from "@/components/Button";
import { demoNotices } from "@/lib/demo-data";

const capabilities = [
  {
    title: "Every certificate, QR-verified",
    body: "Scan any document Kinbridge issues and confirm it&apos;s real in seconds — no phone call to the office.",
  },
  {
    title: "Notices land on WhatsApp",
    body: "Not another app to remember to open. Fee reminders, results, and homework arrive where parents already look.",
  },
  {
    title: "One login, the right view",
    body: "Admins, teachers, parents, and students each see exactly what&apos;s theirs — nothing more, nothing less.",
  },
];

const notices = demoNotices.slice(0, 3);

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* HERO */}
      <HeroSection />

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
