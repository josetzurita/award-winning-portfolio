"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";

/** Lenis smooth scrolling on GSAP's clock, so ScrollTrigger stays in step. Off for reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Mac trackpads add their own inertia, so smooth less there or it feels floaty.
    const mac = /Mac/i.test(navigator.userAgent);
    const lenis = new Lenis({ lerp: mac ? 0.12 : 0.08, wheelMultiplier: 0.85, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
