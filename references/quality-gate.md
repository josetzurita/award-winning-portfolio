# Quality gate

Run every check on the production build. Report numbers, and say what you could not test.

## Look
- [ ] Squint: the project is seen first, the headline second.
- [ ] Swap in another studio's name: something feels wrong. If not, it is still a template.
- [ ] Nothing from the "Never" list in SKILL.md. Run `node scripts/slop-scan.mjs <project>`.
- [ ] One ground, one ink, one accent at most.

## Behave
- [ ] 360, 390, 430, 768, 1440 and 2560 px wide: no sideways scroll, nothing overlapping, nothing cut.
- [ ] A short, wide laptop window (1366 x 650) still shows headline and action.
- [ ] Keyboard only: every control reachable, focus visible.
- [ ] Reduce Motion on: everything present and readable.
- [ ] Slow connection: the hero photo appears, no blank screen.
- [ ] A real phone, not only an emulator. Say so if you could not.

## Measure
- [ ] Lighthouse mobile: 90 or more in every category.
- [ ] LCP under 2.5 s, CLS under 0.05.
- [ ] Images in AVIF or WebP with honest `sizes`.

## Publish
- [ ] Title, description, share image, sitemap, robots, structured data.
- [ ] A test inquiry sent and received.
- [ ] A list of every sentence, fact and image you added that the owner must confirm.
