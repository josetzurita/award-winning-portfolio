# Motion

Motion should feel like one confident hand. Quiet, short, and never in the way.

## Curves
| Use | GSAP ease | CSS |
|---|---|---|
| Things arriving | `power3.out` / `power4.out` | `cubic-bezier(0.25, 1, 0.5, 1)` |
| Things moving across the page | `expo.inOut` / `power3.inOut` | `cubic-bezier(0.7, 0, 0.2, 1)` |
| Tied to scroll | `none` | linear |

## Timing
- Hover: 0.3 s colour, 1.1 s image scale (1.03 to 1.06).
- Entrance: 0.9 to 1.2 s, stagger 0.08 to 0.14 s.
- A layout change: one move where position, size and colour share one clock and curve.

## Rules
- Animate `transform`, `opacity` and `clip-path`. Never width, height or top during scroll.
- Never put two transforms on one element: hover scales the image, parallax moves its wrapper.
- Use `useGSAP` with a scope, or `gsap.context`, and revert on unmount.
- Wrap everything in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
- The page is complete without JavaScript. Hide nothing in CSS that only a script can show again.
- Never hijack the scroll. A pinned section needs a reason the visitor can feel.
