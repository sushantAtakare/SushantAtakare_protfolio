/**
 * Reusable GSAP helpers. Call them inside useGSAP so they are cleaned up with
 * the component, and inside gsap.matchMedia().add(MOTION_OK, ...) so they
 * respect the visitor's motion preference.
 */
import { gsap } from "@/lib/gsap";

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Tweens targets in step with the scroll position. */
export function scrubTo(targets, vars, scrollTrigger) {
  return gsap.to(targets, {
    ease: "none",
    ...vars,
    scrollTrigger: {
      start: "top top",
      end: "bottom top",
      scrub: true,
      ...scrollTrigger,
    },
  });
}

/** Draws SVG strokes from nothing to their full length. */
export function drawStrokes(targets, vars) {
  return gsap.from(targets, {
    drawSVG: "0%",
    duration: 1.4,
    ease: "power2.inOut",
    ...vars,
  });
}
