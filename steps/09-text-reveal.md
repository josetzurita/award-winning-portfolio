# 9. Reveal the text

**Do:** the headline rises line by line from behind a mask: GSAP `SplitText` with `type: "lines"`, `mask: "lines"`, `autoSplit: true`, from `yPercent: 110`, stagger 0.1, `power3.out`. Component: `assets/components/TextReveal.tsx`.

**Rules:** headlines only. Body copy does not perform. Once, not on every scroll past.

**Check:** resize mid-animation; lines re-split and nothing is clipped (descenders included).
