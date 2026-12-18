# 8. Add a preloader

Only when the first screen is worth waiting for (a film or a large photo). It is an introduction, not a spinner.

**Do:** about four seconds at most. Show two details of the work, each with a short phrase, then open onto the hero with a gesture taken from the architecture (slats from a timber screen, a door, a curtain). Component: `assets/components/Preloader.tsx`.

**Rules:** skip it for reduced motion, deep links and repeat visits in the same session. Never wait for more than the first screen. The page is in the HTML underneath.

**Check:** throttle the network. It still ends, and the hero is there when it opens.
