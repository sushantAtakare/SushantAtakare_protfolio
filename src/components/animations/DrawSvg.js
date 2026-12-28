"use client";

import { useRef } from "react";
import { MOTION_OK, drawStrokes } from "@/lib/animations";
import { gsap, useGSAP } from "@/lib/gsap";

const STROKES =
  ":is(path, line, polyline, polygon, circle, ellipse, rect):not([data-static], [data-static] *)";

/**
 * An inline <svg> whose strokes draw themselves when scrolled into view.
 * Pass `scrub` to tie the drawing to the scroll position instead. Shapes
 * marked data-static, or inside a data-static group, are left alone.
 *
 * <DrawSvg viewBox="0 0 100 20" stroke="currentColor" fill="none">
 *   <path d="M0 10 H100" />
 * </DrawSvg>
 */
export default function DrawSvg({ scrub = false, stagger = 0.12, children, ...props }) {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia(root).add(MOTION_OK, () => {
        drawStrokes(STROKES, {
          stagger,
          ...(scrub && { ease: "none" }),
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            ...(scrub ? { end: "bottom 40%", scrub } : { once: true }),
          },
        });
      });
    },
    { scope: root, dependencies: [scrub, stagger], revertOnUpdate: true },
  );

  return (
    <svg ref={root} {...props}>
      {children}
    </svg>
  );
}
