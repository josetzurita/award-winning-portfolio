"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "../lib/gsap";

type Props = { src: string; alt: string; aspect?: string; sizes: string; className?: string };

/** A project photo: slow parallax on the wrapper, a small zoom on the image, so they never fight. */
export default function ProjectFrame({ src, alt, aspect = "3 / 2", sizes, className = "" }: Props) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className={`project-frame ${className}`} style={{ position: "relative", overflow: "hidden", aspectRatio: aspect }}>
      <div data-parallax style={{ position: "absolute", left: 0, right: 0, top: "-10%", bottom: "-10%" }}>
        <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: "cover" }} />
      </div>
    </div>
  );
}
