# 11. Make it work on a phone

Design it, do not shrink it.

**Do:**
- Test at 360, 390 and 430 wide.
- Headline left-aligned, sized to the width, one action reachable by thumb (44 px or taller).
- Recrop the hero for portrait; move the focal point.
- Navigation: one small menu button that opens a full-screen list, large type, numbered.
- Horizontal or pinned desktop effects become a simple vertical story.

**iPhone Safari:** full screens use `100svh` (content) and extend behind the bars; do not attach a filled fixed or sticky element to the top or bottom edge, it tints Safari's toolbar; keep the page background solid; set `formatDetection` off so Safari does not rewrite text into links before React loads.

**Check:** on a real phone. Emulators miss toolbar, font and autoplay problems.
