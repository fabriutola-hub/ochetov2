# Matcha REN Behavior Notes

## Header And Menu

- Desktop nav is fixed at top-right and remains visible while scrolling.
- Desktop nav links reduce opacity on hover over `500ms`.
- Mobile hamburger toggles a full-screen overlay.
- Mobile menu overlay state:
  - Closed: `scaleY(0)`, `opacity: 0`, origin top.
  - Open: `scaleY(1)`, `opacity: 1`, dark background `#2b2726`.
  - Transition: about `800ms` ease-in-out.

## Hero

- Product images are a time-driven carousel. The captured page uses Swiper classes and a cubic-bezier timing function `cubic-bezier(.5,0,0,1)`.
- The clone uses the five extracted hero product images and advances automatically; pause button toggles cycling.
- Cookie notice appears above the hero bottom wave and can be dismissed with the `x` control.
- Wave assets use slow lateral motion (`move-wave` on the original).

## Scroll And Section Behavior

- Link cards use `position: sticky` with `top: 40px` so the second location card overlaps the first during scrolling.
- The original uses lazy-loaded images; the clone renders local assets directly for stable visual QA.
- Buttons use a two-line hover text slide and a scaling dot.

## Responsive Breakpoints

- Primary layout switch occurs at `768px`.
- Hero desktop height is `100vh`; mobile height is approximately `calc(100vh - 80px)` with a captured height of `600px` at 390px viewport width.
- Menu grid switches from `2` columns mobile to `4` columns desktop.
- News switches from stacked mobile articles to a left heading/right article list layout on desktop.

