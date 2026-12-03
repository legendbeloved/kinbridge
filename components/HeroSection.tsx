"use client";

import Link from "next/link";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";

export default function HeroSection() {
  const stats = [
    { value: "10k+", label: "Students enrolled" },
    { value: "500+", label: "Teachers & staff" },
    { value: "98%", label: "Attendance rate" },
    { value: "24/7", label: "Parent access" },
  ];

  const steps = [
    {
      title: "Apply online",
      body: "Submit the admission form in minutes — no paperwork, no office visit.",
    },
    {
      title: "Get verified",
      body: "Every document is QR-verified and issued the moment it's ready.",
    },
    {
      title: "Stay connected",
      body: "Results, fees, and notices arrive on WhatsApp — the app you already check.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative pt-8 sm:pt-20 pb-16 sm:pb-24 grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-marigold/10 text-marigold text-xs font-medium border border-marigold/20 mb-6">
            Admissions open for 2027
          </span>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.02em] mb-6">
            Education, rebuilt
            <br />
            <span className="text-marigold inline-block">for the modern school.</span>
          </h1>
          <p className="text-lg sm:text-xl text-ink/70 dark:text-mist/70 mb-10 max-w-sm sm:max-w-none">
            Kinbridge Demo School&apos;s admissions, results, and fee receipts — verified the
            moment they&apos;re issued, sent straight to the WhatsApp you already check.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link href="/admissions" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">Start an admission</Button>
            </Link>
            <Link href="/faculty" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-ink/20 dark:border-mist/10 text-ink dark:text-mist font-medium hover:bg-ink/5 dark:hover:bg-white/5 transition-colors">
              Meet our faculty
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="relative sm:h-[320px] md:h-[380px] sm:overflow-hidden">
          {/* Left card - marksheet */}
          <div className="glass-panel grain relative sm:absolute sm:inset-x-4 sm:top-0 sm:rotate-[2deg] p-5 sm:p-7 z-10">
            <p className="font-mono text-[10px] text-bridgewater dark:text-bridgewaterDark mb-4 tracking-wider uppercase">
              marksheet · term 2 · grade 8-a
            </p>
            <div className="space-y-2 text-sm font-body">
              <div className="flex justify-between gap-3"><span>Mathematics</span><span className="font-medium text-marigold">88 / 100</span></div>
              <div className="flex justify-between gap-3"><span>Science</span><span className="font-medium text-marigold">91 / 100</span></div>
              <div className="flex justify-between gap-3"><span>English</span><span className="font-medium text-marigold">85 / 100</span></div>
            </div>
            <div className="mt-6 flex justify-end">
              <GlassSeal size={56} label="Verified" />
            </div>
          </div>
          {/* Right card - WhatsApp */}
          <div className="glass-panel relative mt-4 w-full sm:max-w-[14rem] p-4 sm:absolute sm:left-0 sm:bottom-0 sm:mt-0 sm:w-52 sm:-rotate-[2deg]">
            <p className="text-[10px] text-ink/50 dark:text-mist/50 mb-1">WhatsApp</p>
            <p className="text-xs bg-sage/20 rounded-md p-2 leading-snug">
              Aisha&apos;s Term 2 marksheet is ready — verified &amp; attached. 🎓
            </p>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="border-t border-ink/10 dark:border-mist/10 bg-ink/5 dark:bg-mist/5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            {stats.map((s) => (
              <div key={s.value}>
                <span className="block text-2xl sm:text-3xl font-display font-bold text-marigold">{s.value}</span>
                <span className="block text-xs text-ink/50 dark:text-mist/50 mt-1 tracking-wider uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-12 sm:py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center mb-10 sm:mb-16">
          <h2 className="font-display font-semibold text-2xl sm:text-4xl mb-3 sm:mb-4">How Kinbridge works</h2>
          <p className="text-base sm:text-lg text-ink/60 dark:text-mist/60 max-w-2xl mx-auto">
            From admission to results, everything flows in one thread — no new apps to download,
            no new logins to remember.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="group relative flex flex-col items-center">
                <div className="relative h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 rounded-full overflow-hidden mb-4 bg-ink/5 dark:bg-mist/5 border border-ink/10 dark:border-mist/10 group-hover:border-marigold/40 transition-colors">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-marigold opacity-90">{i + 1}</span>
                  </div>
                </div>
                <h3 className="font-display font-medium text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-ink/60 dark:text-mist/60 leading-relaxed text-center max-w-xs">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
