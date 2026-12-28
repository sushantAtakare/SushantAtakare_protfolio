"use client";

import { useRef } from "react";
import { MOTION_OK } from "@/lib/animations";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Plays the hero entrance once on load. Children opt in with data-intro:
 * "title", "item" (staggered) or "art". globals.css keeps them hidden until
 * this runs, so nothing flashes before hydration.
 */
export default function HeroIntro({ children, className }) {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia(root).add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.2 } })
          .fromTo(
            '[data-intro="title"]',
            { autoAlpha: 1, yPercent: 45, clipPath: "inset(-10% -5% 100% -5%)" },
            {
              yPercent: 0,
              clipPath: "inset(-10% -5% -20% -5%)",
              // The clip must go, or it would crop the spotlight circle.
              clearProps: "clipPath,transform",
            },
          )
          .fromTo(
            '[data-intro="item"]',
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, stagger: 0.09, clearProps: "transform" },
            0.2,
          )
          .fromTo(
            '[data-intro="art"]',
            { autoAlpha: 0, y: 60 },
            { autoAlpha: 1, y: 0, duration: 1.5, clearProps: "transform" },
            0.15,
          );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
