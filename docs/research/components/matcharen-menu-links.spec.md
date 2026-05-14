# MatchaRenMenuAndLinks Specification

## Overview

- Target files: `src/components/matcharen/MenuSection.tsx`, `src/components/matcharen/LinkCards.tsx`
- Screenshot: `docs/design-references/matcharen/matcharen-desktop-full.png`
- Interaction model: static grid, hover buttons, sticky link cards.

## Menu Styles

- Section background `#f7f2f3`, green text `#00672a` / `#007e27`.
- Heading `Menu`: Copperplate, desktop `128px`, mobile `60px`, tight tracking.
- Grid: desktop `4` columns of `180px`, gap `20px`; mobile `2` columns of about `165px`, gap `20px`.
- Product labels: uppercase, `#007e27`, line height `1.25`.

## Link Card Styles

- Outer spacing: horizontal `20px` mobile, `80px` desktop.
- Cards: `height: 440px` mobile, `792px` desktop, border radius `12px` mobile / `32px` desktop, sticky `top: 40px`.
- First card background: `/images/home/link-list-image.webp`, overlay title image right/center.
- Second card background: `/images/home/location-link-bg.webp`, dark overlay, centered Copperplate heading and button.

## Assets

- Eight `/images/home/menu-item-*.webp` assets.
- `/images/home/menu-wave.webp`, `/images/home/menu-sp-wave.webp`, `/images/common/three-person-parts.svg`
- `/images/home/link-list-image.webp`, `/images/home/link-list-image-char.webp`, `/images/home/location-link-bg.webp`

