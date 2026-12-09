---
name: Paniagua Marini
description: A discreet private atelier rendered as a burgundy-and-gold reading room: oxblood ground, gold hairlines, large Didone display type.
colors:
  oxblood: "#560003"
  oxblood-deep: "#330002"
  card-base: "#4D0003"
  card-top: "#6E0608"
  hero-mid: "#820A0A"
  hero-top: "#980F0F"
  gold: "#C9A961"
  gold-bright: "#E4C97A"
  cream: "#F0E8D4"
  cream-strong: "#F5F2E9"
  cream-soft: "#D4CBB5"
typography:
  display:
    fontFamily: "Gloock, Playfair Display, serif"
    fontSize: "clamp(3rem, 1.5rem + 5.9vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Gloock, Playfair Display, serif"
    fontSize: "clamp(2.5rem, 1.4rem + 4.2vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Gloock, Playfair Display, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0"
  lead:
    fontFamily: "Cormorant Garamond Variable, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.5vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Cormorant Garamond Variable, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.2em"
rounded:
  none: "0"
  dot: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  section: "clamp(96px, 11vw, 176px)"
  card-gap: "20px"
  button-gap: "16px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.oxblood-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 30px"
    height: "52px"
  button-gold-hover:
    backgroundColor: "{colors.gold-bright}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.gold}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 30px"
    height: "52px"
  button-line-hover:
    textColor: "{colors.gold-bright}"
  card:
    backgroundColor: "{colors.card-base}"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "40px 36px 36px"
  stat-value:
    textColor: "{colors.gold}"
    typography: "{typography.headline}"
---

# Design System: Paniagua Marini

## Overview

**Creative North Star: "The Oxblood Reading Room"**

One expert, one signature, one clear action. The page is a drenched oxblood ground lit from the hero, with gold used only as hairline, numeral, italic accent word and primary button. Type is very large Didone display against quiet cream; every label is sized to be read at a glance. The system is recognisable with all copy removed: nested gold frames, corner ticks, divided bands.

Density is generous and slow: sections breathe at 96 to 176px, one idea per band. Depth is tonal, never shadowed. The reference mock (La Boutique) is binding for composition, detail level and palette; the build raises its small labels to a 14px floor.

**Key Characteristics:**
- Oxblood ground with deeper wells (#330002) and a lit hero radial (hero-top to hero-mid).
- Gold as rule, numeral, accent word, primary action. Nothing else is gold.
- Gloock roman headings with one italic gold accent word each.
- 1px hairline frames, corner brackets with dots, corner ticks.
- Square corners everywhere; flat tonal gradients instead of shadows.
- One icon family, one hero load choreography, reveals that respect reduced motion.

## Colors

A burgundy-and-gold palette owned by the client; no hues beyond it. The `--line`, `--line-soft` and `--gold-wash` tints are color-mix of gold over transparency (34%, 18%, 12%) and add no new hue.

### Primary
- **Oxblood** (#560003): page ground (body, header bar tone).
- **Gold** (#C9A961): hairlines, numerals, accent words, primary button fill, icons, scrollbar, selection.
- **Gold Bright** (#E4C97A): hover and focus state of gold only; focus ring (2px, 4px offset).

### Secondary
- **Hero ramp** (#980F0F hero-top, #820A0A hero-mid): the lit radial behind the hero. Large soft fields only, never flat blocks or borders.

### Neutral
- **Deep Oxblood** (#330002): wells, footer, mobile menu, text on gold, bottom of every card gradient.
- **Card Base** (#4D0003) and **Card Top** (#6E0608): card and stat-band gradients, top (card-top) to bottom (card-base or deep).
- **Cream Strong** (#F5F2E9): display headings, contact values.
- **Cream** (#F0E8D4): body text.
- **Cream Soft** (#D4CBB5): leads, notes, captions, stat labels.
- **Line / Line Soft / Gold Wash**: 34% / 18% / 12% gold tints for borders, dividers, outlined-button hover fill.

### Named Rules
**The Gold Is Earned Rule.** Gold marks a rule, a numeral, one italic accent word, an icon or the primary action. Never body text, never a large fill beyond the button.

**The Owner's Palette Rule.** Add no colour. New depth comes from existing stops or color-mix of gold.

## Typography

**Display Font:** Gloock (with Playfair Display, serif). Roman 400; the italic accent is browser-synthesised oblique, not a true italic.
**Body Font:** Cormorant Garamond Variable (with Georgia, serif), including italic.
**Label Font:** Inter Variable (with system-ui, sans-serif).

**Character:** Heavy-contrast Didone display, a literary Garamond voice, and a sober tracked sans for anything functional.

### Hierarchy
- **Display** (Gloock 400, clamp 3rem to 5.75rem, 0.9): the stacked hero name, three lines.
- **Headline** (Gloock 400, clamp 2.5rem to 4.5rem, 1.04): section titles, with one gold italic accent word; stat values at clamp 3rem to 5rem.
- **Title** (Gloock 400, 1.75rem, 1.12): speciality card titles.
- **Lead** (Cormorant italic, clamp 1.25rem to 1.5rem, 1.6, cream-soft): section intros and tagline.
- **Body** (Cormorant 400, 1.25rem, 1.6, cream): paragraphs, 20px floor.
- **Label** (Inter 500, 0.875rem, 0.2em tracking, uppercase): links, captions, buttons (0.16em), 14px floor.

### Named Rules
**The Floor Rule.** Labels never under 14px, body never under 20px; legibility beat the reference's small caps.

**The One Accent Word Rule.** Each heading carries at most one italic gold word.

## Layout

Home: hero, four specialities, stat band, closing invitation, footer; the other pages (Chi sono, Servizi, Incarichi, Contatti) share the same header, page intro and footer. Container is `min(100% - 2*gutter, 1296px)`, gutter clamp(20px, 5vw, 72px). Section rhythm is clamp(96px, 11vw, 176px). Header height 76px, 92px from 1100px, 100px from 1440px; anchors offset by it.

Breakpoints as used: 520 (stacked buttons below), 700 (cards 2-up), 900 (hero two-column 1.08fr/0.92fr, stat band 4-up), 1100/1280/1440 (header scale), 1180 (cards 4-up). Mobile nav is a full-height deep-oxblood menu with 1.9 to 2.5rem links. Content stays visible without JS.

Responsive rules (checked by `pnpm test:responsive` from 280 to 2560 px): no horizontal scroll at any width; touch targets at least 44px and mouse targets at least 32px; text never under 14px; the header brand never touches the menu button (the role line hides under 390px and the avatar and name shrink under 480, 360 and 300px); on laptops 900px or wider and up to 820px tall the hero tightens its spacing so both buttons stay above the fold. `.container` is the only width rule (`max-width: none` cancels Tailwind's own `container` utility).

## Elevation & Depth

No box-shadows. Depth is tonal: card-top to card-base to deep gradients, 1px hairline borders, nested inset frames, and a hero radial. State changes lift a card 4px and brighten its border from line-soft to line.

### Named Rules
**The Flat Hairline Rule.** Separate surfaces with a gold hairline or a tonal step, never a shadow.

## Shapes

Square. Border-radius is 0 on buttons, cards, frames and portraits; the only round form is the 4px gold dot in each frame corner. Geometry is hairline: 1px frames, 32px rule segments, 64px corner ticks. The medallion logo is the one circular crop.

## Components

### Buttons
- **Shape:** square, 52px min height, 0 30px padding, 1px gold border, Inter caps 14px at 0.16em.
- **Gold (primary):** gold fill, deep oxblood text; hover to gold-bright.
- **Line (secondary):** transparent, gold text; hover gold-wash fill and gold-bright text and border.
- **Behaviour:** trailing arrow icon slides 4px on hover; press moves 1px down.

### Hero Frame
The studio emblem (Logo.webp, gilded relief) at ~520px (aspect 0.92) inside two nested 1px line frames, four corner brackets with a 4px gold dot, an inner inset border on the image, a light burgundy multiply tint, and a Gloock italic gold caption. The header brand mark is the owner's smiling portrait (Julio1-avatar.webp), a square with a 1px gold border and 3px inset.

### Speciality Cards
Gradient card-top to card-base, 1px line-soft border, large gold Gloock numeral, Gloock title, cream body, gold caps "more" link with arrow. A gold corner tick (64px, 1px) sits at top-left at half scale and grows to full on hover with a 4px lift.

### Stat Band
Full-width band between hairlines, 2-up on mobile and 4-up from 900px, columns divided by line-soft rules. Gold Gloock numerals count up on reveal; cream-soft caps labels.

### Navigation
Portrait mark plus name lockup, five caps links, gold reserve button (no language switch while the site is Italian only); collapses to a burger with a full-screen menu. Header and mobile menu use deep oxblood.

### Icons
One family: Tabler (MIT) via `@iconify-json/tabler`, inlined at build, 1.5 stroke, round caps, 18 to 22px, currentColor.

### Motion
GSAP (ScrollTrigger, SplitText), all in `src/scripts/motion.ts`; easing `expo.out`. The signature is the appraiser's raking light: the hero relief is unveiled, a light sweeps across it, then follows the cursor (on touch, the scroll). Supporting motion: heading lines rise from a mask, hairlines glint, quantities count up (never registration numbers), a gold rail follows the career timeline, a reading-progress line sits under the header, and pages cross-fade through native view transitions. Everything spatial is off under prefers-reduced-motion; content is visible without JavaScript. Hide with opacity only, and never tween `transform` on an element that has a CSS transform transition.

## Do's and Don'ts

### Do:
- **Do** keep every surface square with 1px gold hairlines (line or line-soft).
- **Do** use gold only for rules, numerals, one accent word per heading, icons and the primary button.
- **Do** keep labels at 14px or larger and body at 20px or larger.
- **Do** use Gloock for headings, Cormorant for voice, Inter caps for labels and controls.
- **Do** build new depth from existing palette stops and color-mix of gold.
- **Do** gate all motion behind prefers-reduced-motion and keep content visible without JS.

### Don't:
- **Don't** add box-shadows, rounded corners or new hues.
- **Don't** use cream paper or small grey type (the generic heritage-luxury look this world refuses).
- **Don't** introduce a second icon family or decorative glyphs.
- **Don't** treat the italic Gloock accent as a true italic; it is synthesised, so keep it to display sizes.
- **Don't** copy the build's defects (below) into new surfaces.

Not canonized (defects the build carries): the tracked caps eyebrow with leading and trailing rules above section titles (repeated in every section) is a kicker device, left in place but not a rule for new surfaces.
