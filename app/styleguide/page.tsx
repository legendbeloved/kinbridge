"use client";

import Link from "next/link";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { EmptyState } from "@/components/EmptyState";
import { SkeletonList, SealLoader } from "@/components/Skeleton";
import { PrivacyNote } from "@/components/PrivacyNote";

const colors = [
  { name: "Ink", token: "ink", value: "#16202C", note: "Base text and dark surface" },
  { name: "Mist", token: "mist", value: "#EEF2F6", note: "Light surface and light text" },
  { name: "Bridgewater", token: "bridgewater", value: "#2A6F73", note: "Primary tint, links" },
  { name: "Bridgewater dark", token: "bridgewaterDark", value: "#3E9195", note: "Links on dark" },
  { name: "Marigold", token: "marigold", value: "#E9A23B", note: "The one accent per screen" },
  { name: "Sage", token: "sage", value: "#6B8F71", note: "Success, complete" },
  { name: "Sage dark", token: "sageDark", value: "#82AC88", note: "Success on dark" },
  { name: "Ember", token: "ember", value: "#C4573E", note: "Error, destructive" },
  { name: "Ember dark", token: "emberDark", value: "#DB7761", note: "Error on dark" },
];

const typeScale = [
  { name: "3xl", className: "text-3xl", note: "Page hero" },
  { name: "2xl", className: "text-2xl", note: "Page heading" },
  { name: "xl", className: "text-xl", note: "Section heading" },
  { name: "lg", className: "text-lg", note: "Card title" },
  { name: "base", className: "text-base", note: "Body" },
  { name: "sm", className: "text-sm", note: "Secondary" },
  { name: "xs", className: "text-xs", note: "Meta" },
];

export default function StyleGuidePage() {
  return (
    <main className="mx-auto w-full max-w-4xl p-5 sm:p-8">
      <Link href="/" className="font-display font-medium text-lg">
        kinbridge
      </Link>
      <h1 className="font-display font-semibold text-3xl mt-6 mb-2">Design system</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-10">
        The tokens and primitives every Kinbridge screen is built from. Change a token here and it
        updates everywhere.
      </p>

      <Section title="Colour" description="Ink and Mist are the bases. Bridgewater is the tint, Marigold the accent, Sage the success tone, Ember the error tone.">
        <div className="grid sm:grid-cols-3 gap-3">
          {colors.map((color) => (
            <div key={color.token} className="glass-panel p-3">
              <div className="h-14 rounded-md border border-ink/10 dark:border-mist/10" style={{ backgroundColor: color.value }} />
              <p className="font-medium text-sm mt-2">{color.name}</p>
              <p className="font-mono text-xs text-ink/50 dark:text-mist/50">{color.value}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">{color.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Type" description="Space Grotesk for display, General Sans for body, IBM Plex Mono for codes and dates.">
        <div className="glass-panel p-5 space-y-3">
          {typeScale.map((step) => (
            <div key={step.name} className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-ink/50 dark:text-mist/50 w-10">{step.name}</span>
              <span className={`font-display font-semibold ${step.className}`}>The bridge is the seal</span>
              <span className="text-xs text-ink/50 dark:text-mist/50 ml-auto hidden sm:block">{step.note}</span>
            </div>
          ))}
          <div className="flex items-baseline gap-4 pt-3 border-t border-ink/10 dark:border-mist/10">
            <span className="font-mono text-xs text-ink/50 dark:text-mist/50 w-10">mono</span>
            <span className="font-mono text-base">f6e5d4c3b2a1 · 15 Nov 2026</span>
          </div>
        </div>
      </Section>

      <Section title="Buttons" description="Finnish one primary action per screen. Marigold is used once — usually the one thing you came to do.">
        <div className="glass-panel p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="text">Text link</Button>
            <Button loading>Loading</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>
      </Section>

      <Section title="Surfaces" description="Glass panels carry a soft blur and border. The grain overlay keeps gradients from looking flat.">
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="glass-panel p-5">
            <p className="font-display font-medium">glass-panel</p>
            <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">The default card. One panel per idea.</p>
          </div>
          <div className="glass-panel grain relative overflow-hidden p-5">
            <p className="font-display font-medium">glass-panel + grain</p>
            <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">Used behind hero art and the seal.</p>
          </div>
        </div>
      </Section>

      <Section title="The Glass Seal" description="Reserved for verified, official moments only — a document issued, a fee cleared, an admission approved. Never decorative.">
        <div className="glass-panel p-6 flex flex-wrap items-center gap-8">
          <div className="text-center">
            <GlassSeal size={72} label="Verified" />
          </div>
          <div className="text-center">
            <GlassSeal size={72} glowing={false} label="Plain" />
          </div>
          <div className="min-w-[8rem]">
            <SealLoader label="Settling…" />
          </div>
        </div>
      </Section>

      <Section title="States" description="Empty and error states speak in the product voice and always say what happens next.">
        <div className="grid sm:grid-cols-2 gap-3">
          <EmptyState
            title="No notices yet"
            body="Post your first notice and it will appear on every family's dashboard."
            action={{ label: "Write a notice", href: "/admin/notices" }}
          />
          <EmptyState
            variant="error"
            title="We couldn't load the roster"
            body="Your entries are safe. Try again in a moment."
            action={{ label: "Retry", onClick: () => undefined }}
          />
        </div>
        <div className="mt-3">
          <SkeletonList rows={2} />
        </div>
      </Section>

      <Section title="Privacy note" description="A quiet standing note that says who can see a screen.">
        <PrivacyNote>
          Only you and your parents see this. Staff notes are never shown here.
        </PrivacyNote>
      </Section>
    </main>
  );
}

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="font-display font-medium text-xl">{title}</h2>
      <p className="text-sm text-ink/60 dark:text-mist/60 mt-1 mb-4 max-w-2xl">{description}</p>
      {children}
    </section>
  );
}
