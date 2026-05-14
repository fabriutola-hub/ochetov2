# MatchaRenContentSections Specification

## Overview

- Target files: `src/components/matcharen/MatchaExplainer.tsx`, `src/components/matcharen/ConceptSection.tsx`
- Screenshot: `docs/design-references/matcharen/matcharen-desktop-full.png`
- Interaction model: static with decorative wave motion.

## Matcha Explainer Styles

- Section background: `#00672a`, text `#f7f2f3`, overflow hidden.
- Desktop height captured about `948px`; mobile captured about `1304px`.
- Heading desktop: Copperplate, `96px`, line height `96px`, rotated `90deg`, white/pale color.
- Heading mobile: Copperplate, `60px`, line height `60px`, centered.
- Body text desktop: `clamp(12px, calc(100 / 1440 * 16vw), 20px)`, line height `1.5`.

## Concept Styles

- Pale background `#f7f2f3`.
- Desktop image width around `37.5vw`, rounded `12px`, placed left with text block around `25vw` right.
- Mobile image fills container width with `12px` radius, text appears after large vertical gap.

## Assets

- `/images/home/second-view-matcha.webp`
- `/images/home/bg-reception-black.svg`
- `/images/home/matcha-drink-1.webp` through `/matcha-drink-6.webp`
- `/images/home/concept-image.webp`
- `/images/common/person-01.webp`
- `/images/home/concept-wave.webp`

