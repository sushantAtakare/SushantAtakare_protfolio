import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let instance = null;

/** The active Lenis instance, or null when smooth scrolling is off. */
export const getLenis = () => instance;

/**
 * Starts page-wide smooth scrolling and returns its cleanup function.
 * Lenis runs on GSAP's ticker, so the page has a single animation loop and
 * ScrollTrigger always reads the same scroll position Lenis just set.
 */
export function startSmoothScroll() {
  const lenis = new Lenis({
    lerp: 0.11,
    anchors: true,
    stopInertiaOnNavigate: true,
  });
  const onTick = (time) => lenis.raf(time * 1000);

  const stopListening = lenis.on("scroll", () => ScrollTrigger.update());
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);
  instance = lenis;

  return () => {
    stopListening();
    gsap.ticker.remove(onTick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
    if (instance === lenis) instance = null;
  };
}
