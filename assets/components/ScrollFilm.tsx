"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "../lib/gsap";
import { Frames } from "../lib/frames";

const COUNT = 720; // frames in /public/frames/{d,m}, named 0001.webp onwards
const SCREENS = 6; // how many screens of scrolling the film lasts
const GLIDE = 0.16; // seconds of lag in each of the two easing stages

const range = (from: number, to: number, step = 1) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
// Coarse first, so the whole film can be scrubbed before every frame has arrived.
const order = [...new Set([...range(1, COUNT, 8), COUNT, ...range(1, COUNT, 4), ...range(1, COUNT, 2), ...range(1, COUNT)])];

/** A film the visitor scrubs by scrolling. `children` sit on top of it. */
export default function ScrollFilm({ label, still, children }: { label: string; still: string; children?: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setFlat(true), 0);
      return () => clearTimeout(t);
    }
    const el = section.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const small = window.matchMedia("(max-width: 820px)").matches;
    const abort = new AbortController();
    const frames = new Frames(small ? "/frames/m" : "/frames/d", small ? 28 : 44, abort.signal);
    let lead = 1;
    let current = 1;
    let drawn = -1;
    let direction = 1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      drawn = -1;
    };
    const tick = () => {
      const travel = el.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / travel));
      const target = 1 + progress * (COUNT - 1);
      if (Math.abs(target - current) > 0.5) direction = Math.sign(target - current);
      const share = 1 - Math.exp(-gsap.ticker.deltaRatio(60) / 60 / GLIDE);
      lead += (target - lead) * share;
      current += (lead - current) * share;
      if (Math.abs(target - current) < 0.3) current = lead = target;
      const want = Math.round(current);
      frames.prepare(want, direction);
      const found = frames.nearest(want);
      if (!found || found[0] === drawn) return;
      const [n, image] = found;
      const scale = Math.max(cv.width / image.width, cv.height / image.height);
      const w = image.width * scale;
      const h = image.height * scale;
      ctx.drawImage(image, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
      drawn = n;
    };

    resize();
    window.addEventListener("resize", resize);
    gsap.ticker.add(tick);
    frames.download(order).catch((err) => {
      if (abort.signal.aborted) return;
      console.error(err);
      setFlat(true);
    });
    return () => {
      abort.abort();
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", resize);
      frames.close();
    };
  }, []);

  return (
    <section ref={section} className="film" style={{ height: flat ? "100svh" : `${SCREENS * 100}svh` }} aria-label={label}>
      <div className="film-stage">
        {/* The still is underneath, so there is a picture before the first frame arrives. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="film-media" src={still} alt="" />
        {!flat && <canvas ref={canvas} className="film-media" aria-hidden="true" />}
        <div className="film-over">{children}</div>
      </div>
    </section>
  );
}
