# 10. Turn photos into a film and scrub it on scroll

The visitor walks through the project by scrolling.

## Make the film
- One continuous camera move, no cuts or crossfades: street, entry, rooms, the view.
- In a video model (for example Higgsfield), pass the project stills as references and ask for a single long take. Generating between a start and end frame tends to dissolve, which reads as a crossfade.
- No people, no moving things that look wrong in reverse.
- Check the result against the design. Say where the model invented something. Never present an invented room as built work.

## Turn it into frames
`scripts/extract-frames.sh film.mp4 public/frames` writes a desktop and a lighter phone set.

## Play it
`assets/components/ScrollFilm.tsx` with `assets/lib/frames.ts`: frames drawn to a canvas, only those near the playhead decoded, two easing stages so wheel steps read as one move, a still image for reduced motion. Set `COUNT` to your number of frames.

**Budget:** the phone set under about 30 MB, loaded after the first screen.

**Check:** scroll forward, back and fast on a real phone. No flashes, no stalls.
