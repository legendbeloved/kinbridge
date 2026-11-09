# Kinbridge — Brand Guide

## The Name

**Kin** (family) + **bridge** (the structure connecting two sides). The name is literal, not decorative: this product's entire job is being the reliable structure between a school's records and the families who need to trust them.

**Tagline:** *Kin, kept in the loop.*
Plainer alternate for contexts that need it spelled out (app store listings, first-time explainers): *The bridge between school and home.*

**Brand statement:** Kinbridge is the record-keeping and communication layer between a school and the families it serves — built so every certificate, result, and receipt a school issues is instantly verifiable, and every notice a school sends actually reaches the phone parents already check.

**Mission:** Make school records trustworthy enough to share, and school communication fast enough to matter.
**Vision:** A school day that reaches home the moment it happens — verified, not just sent.

## Why Not the Obvious Palette

Before landing here: the two most common "warm and human" defaults right now are (1) cream background + serif + terracotta-clay accent, and (2) generic blue-for-trust edtech palettes (which is what Entab, Fedena, and most of the category already use — see the deconstruction report). Both were deliberately avoided — the first because it's become a template tell, the second because it would make Kinbridge look like every other player it's trying to differentiate from.

## Color — "Structure and Warmth"

The palette literally enacts the name: cool structural tones (the bridge, the institution) meeting one warm accent (kin, the people crossing it).

| Token | Hex | Role |
|---|---|---|
| Ink | `#16202C` | Dark-mode base, primary text on light |
| Mist | `#EEF2F6` | Light-mode base, glass panel tint source |
| Bridgewater | `#2A6F73` | Structural / secondary — deep teal, institutional trust without the generic-edtech-blue cliché |
| Marigold | `#E9A23B` | Primary accent — warmth, celebration, achievement. Used with restraint: one accent moment per screen, never a wash |
| Sage | `#6B8F71` | Success — muted, not neon |
| Ember | `#C4573E` | Destructive/error — warm brick, not alarm-red |

Glass Liquid execution: frosted panels use Mist at 60–75% opacity over a soft Bridgewater-to-Ink gradient backdrop with a subtle grain overlay (never a flat gradient — see your own "make it human" rules). Dark mode inverts the base but keeps Marigold and Bridgewater identical — the accent should read the same in both modes.

## Typography

- **Display — Space Grotesk** (Google Fonts): geometric, structural — carries the "bridge as engineering" side of the name. Used for headlines and section titles only, never body copy.
- **Body — General Sans** (Fontshare, free/licensed; fallback stack: `-apple-system, "Segoe UI", sans-serif`): humanist, warm, high x-height for dense dashboard tables — carries the "kin" side.
- **Mono — IBM Plex Mono** (Google Fonts): certificate numbers, verification codes, anything the eye needs to scan character-by-character.

**Modular scale (base 16px):** 12 / 14 / 16 / 18 / 20 / 24 / 30 / 36 / 48 / 60
**Weights:** thin 300 · regular 400 · medium 500 · semibold 600 · bold 700
**Line height / letter spacing:** large display (48–60px): 1.05 line-height, −0.02em tracking. Section headings (24–36px): 1.15, −0.01em. Body (16–18px): 1.6, 0. Captions/labels (12–14px): 1.4, +0.02em (loose tracking at small size per your rule).

Full token values are in `brand-system.json`.

## The Signature Element — "The Glass Seal"

The one thing this product should be remembered by: a circular frosted-glass verification mark with a Marigold inner glow that appears on every verified document and settles into place with a soft spring animation whenever something becomes officially real — a report card finalizes, a fee clears, an admission is approved. It's not decoration; it's a functional trust signal that recurs everywhere (hero mockup, success toasts, the public verification portal), so it becomes ownable the way a real logo mark should be. See `logo-concept.svg`.

## Logo Direction

Wordmark in Space Grotesk Medium, lowercase (`kinbridge`), with the icon mark — a simplified two-arc bridge silhouette that doubles as the Glass Seal ring — sitting to its left. Full concept rendered in `logo-concept.svg`.

## Making It Feel Human, Applied Here (not restated generically)

- Hero headline's second line ("kept in the loop.") sets in Marigold as a deliberate two-tone break from the uniform heading block above it.
- Hero mockup: a real verified-marksheet panel, tilted 4°, Glass Seal glowing bottom-right, overlapping a smaller phone mockup showing the WhatsApp notification behind it — not a generic dashboard screenshot with a floating stat card.
- No vanity stats in the hero ("10,000+ schools") — three named real capabilities instead, since Kinbridge has none of that history yet and shouldn't borrow Entab's trust-by-longevity move.
- Empty/error states written in-voice, no apology, no system-speak: *"Nothing here yet — once your school posts a result, it shows up the moment it's ready."* not *"No data found."*

## Component System (buttons, forms, motion)

Full state/size/token detail is in `brand-system.json`. Philosophy in short: every button, form field, and transition should feel like it has physical weight — glass panels settle rather than snap, the Glass Seal is the one animated flourish that's allowed to be showy, everything else is quiet and fast (150–250ms). Loading states never spin generically; they use the Seal's settle motion at reduced scale.

## Dark / Light

Both modes share Marigold and Bridgewater exactly. Light mode: Mist base, Ink text, glass panels at higher opacity (more light to catch). Dark mode: Ink base, Mist text, glass panels at lower opacity with a stronger blur radius so they still read as "glass" rather than flat cards against a dark backdrop. Full token pairs in the JSON.
