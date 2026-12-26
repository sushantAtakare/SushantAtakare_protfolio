"use client";

import { MOTION_OK } from "@/lib/animations";
import { gsap, useGSAP } from "@/lib/gsap";
import { startSmoothScroll } from "@/lib/lenis";

/**
 * Mounted once in the root layout. With reduced motion, Lenis is never
 * created and the page keeps native scrolling.
 */
export default function SmoothScroll() {
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, startSmoothScroll);
  });

  return null;
}
