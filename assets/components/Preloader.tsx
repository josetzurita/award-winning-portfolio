"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

export type Scene = { image: string; phrase: string };

const SLATS = 14;
const SEEN = "preloader-seen";

/** Two details of the work, each with a phrase, then slats close over them and open onto the page.
 *  About four seconds. Skipped for reduced motion, deep links and repeat visits in a session. */
export default function Preloader({ scenes, onReveal }: { scenes: [Scene, Scene]; onReveal?: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const reveal = useRef(onReveal);
  const [done, setDone] = useState(false);

  useEffect(() => {
    reveal.current = onReveal;
  }, [onReveal]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      location.hash !== "" ||
      sessionStorage.getItem(SEEN) === "1";
    if (skip) {
      reveal.current?.();
      const t = window.setTimeout(() => setDone(true), 0);
      return () => clearTimeout(t);
    }

    let alive = true;
    let ctx: gsap.Context | undefined;
    const start = () => {
      if (!alive || ctx) return;
      ctx = gsap.context(() => {
        const [a, b] = gsap.utils.toArray<HTMLElement>(".pre-shot");
        const [one, two] = gsap.utils.toArray<HTMLElement>(".pre-phrase b");
        const slats = gsap.utils.toArray<HTMLElement>(".pre-slats i");
        gsap.set([one, two], { yPercent: 130 });
        gsap
          .timeline({
            onComplete: () => {
              sessionStorage.setItem(SEEN, "1");
              setDone(true);
            },
          })
          .fromTo(a.querySelector("img"), { scale: 1.18 }, { scale: 1.02, duration: 1.7, ease: "none" }, 0)
          .to(one, { yPercent: 0, duration: 0.7, ease: "power4.out" }, 0.2)
          .to(one, { yPercent: -130, duration: 0.35, ease: "power3.in" }, 1.15)
          .fromTo(b, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.6, ease: "expo.inOut" }, 1.25)
          .fromTo(b.querySelector("img"), { scale: 1.2 }, { scale: 1.02, duration: 1.6, ease: "power1.out" }, 1.25)
          .to(two, { yPercent: 0, duration: 0.6, ease: "power4.out" }, 1.65)
          .to(two, { yPercent: -130, duration: 0.35, ease: "power3.in" }, 2.4)
          .fromTo(slats, { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 0.4, ease: "power3.inOut", stagger: { amount: 0.28 } }, 2.4)
          .set(".pre-scene", { autoAlpha: 0 }, 3.09)
          .set(slats, { transformOrigin: "right" }, 3.095)
          .call(() => {
            el.style.pointerEvents = "none";
            reveal.current?.();
          }, undefined, 3.1)
          .to(slats, { scaleX: 0, duration: 0.55, ease: "power3.inOut", stagger: { amount: 0.36 }, immediateRender: false }, 3.1);
      }, el);
    };
    // Start once both stills can be drawn, but never wait long for them.
    Promise.all(Array.from(el.querySelectorAll("img"), (img) => img.decode().catch(() => {}))).then(start);
    const fallback = window.setTimeout(start, 2000);

    return () => {
      alive = false;
      clearTimeout(fallback);
      ctx?.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pre-scene">
        {scenes.map((s) => (
          <div className="pre-shot" key={s.image}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt="" />
          </div>
        ))}
        {scenes.map((s) => (
          <p className="pre-phrase" key={s.phrase}>
            <span>
              <b>{s.phrase}</b>
            </span>
          </p>
        ))}
      </div>
      <div className="pre-slats">
        {Array.from({ length: SLATS }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  );
}
