---
name: award-winning-portfolio
description: Design and build an editorial, high-end portfolio website for an architecture, interior design or creative studio, or fix one that looks AI-made. Use when someone asks for a portfolio site, a studio website, a redesign, "un-slop" or "make it look expensive", or wants one section (header, hero, selected work, project page, about, services, contact, footer), a preloader, text reveals, a scroll-scrubbed film or a phone layout.
---

# Award-winning portfolio

A method for studio websites where the work is the loudest thing on the page. It decides for the reader: what to cut, which type, where every element sits, how it moves and how it behaves on a phone.

## Pick the job

| The person wants | Do this |
|---|---|
| A new site | Discovery, then Direction, then build section by section, then the quality gate |
| An existing site fixed | Audit with `scripts/slop-scan.mjs` and by eye, then the eleven steps in order |
| One section or effect | Open that file in `sections/` or `steps/` and follow it |

## Working rules

1. **Ask before building.** Run `references/01-discovery.md`. Never invent projects, clients, awards, numbers or quotes. A missing thing is a labelled grey block.
2. **Agree the direction first.** One written direction and one first screen, approved, before any other page.
3. **One change at a time.** Make it, look at it in a real browser at desktop and phone widths, then move on. Report what you saw.
4. **The person's photographs set the palette.** Nothing is coloured because it is a default.
5. **Design the finished still page before animating it.** Motion cannot rescue a weak layout.

## The eleven steps (fixing a page)

| # | Step | File |
|---|---|---|
| 1 | Cut the eyebrow | `steps/01-eyebrow.md` |
| 2 | Declutter: keep one photo | `steps/02-declutter.md` |
| 3 | Pick a real typeface | `steps/03-typeface.md` |
| 4 | Fix the type layout | `steps/04-type-layout.md` |
| 5 | Let the photo fill the screen | `steps/05-imagery.md` |
| 6 | Give the layout room | `steps/06-layout.md` |
| 7 | Clean up the header | `steps/07-header.md` |
| 8 | Add a preloader | `steps/08-preloader.md` |
| 9 | Reveal the text | `steps/09-text-reveal.md` |
| 10 | Turn photos into a film, scrub it on scroll | `steps/10-scroll-film.md` |
| 11 | Make it work on a phone | `steps/11-mobile.md` |

## Sections (building a page)

`sections/header.md` · `hero.md` · `selected-work.md` · `project-page.md` · `about.md` · `services.md` · `contact.md` · `footer.md`

Every section file gives: its job, layout options with real references, rules, phone behaviour and checks.

## References

- `references/01-discovery.md`: what to ask and gather
- `references/02-direction.md`: concept, palette, type, grid
- `references/03-inspiration.md`: real studio sites and the one idea to learn from each
- `references/motion.md`: easing, timing, what may move
- `references/quality-gate.md`: the checks before anything is called done

## Code

`assets/` holds working pieces for Next.js (App Router), React, TypeScript, GSAP and Lenis. Copy them in and restyle them with the project's tokens. Read the documentation shipped with the installed versions before using an API you are unsure of.

## Never

Gradient headlines, glass panels, drop shadows, emoji, three icon cards, "eyebrow" labels over headlines, arrows on buttons, centred headline with a subtitle and two buttons, stock photos, fake logo strips, invented numbers, scroll that makes people wait, a loading screen longer than about four seconds.
