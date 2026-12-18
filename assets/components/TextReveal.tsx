"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "../lib/gsap";

/** A headline that rises line by line from behind a mask, once. */
export default function TextReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        SplitText.create(ref.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <h2 ref={ref} className={className}>
      {children}
    </h2>
  );
}
