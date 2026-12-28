"use client";

import { useRef } from "react";
import { MOTION_OK } from "@/lib/animations";
import { gsap, useGSAP } from "@/lib/gsap";

const CAN_HOVER = `${MOTION_OK} and (hover: hover) and (pointer: fine)`;

/**
 * Inverts text inside a circle that follows the pointer.
 *
 * A second copy of the text, in the opposite colours, sits on top and is
 * masked down to the circle. It ignores the pointer and selection, so the
 * original text behaves as usual. Touch and reduced motion get plain text.
 *
 * <SpotlightText size={90}>React Native Developer</SpotlightText>
 */
export default function SpotlightText({ children, size = 96, className = "" }) {
  const root = useRef(null);
  const layer = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(CAN_HOVER, () => {
        const text = root.current;
        const { style } = layer.current;
        const spot = { x: 0, y: 0, radius: 0 };

        const paint = () => {
          style.setProperty("--spot-x", `${spot.x}px`);
          style.setProperty("--spot-y", `${spot.y}px`);
          style.setProperty("--spot-radius", `${spot.radius}px`);
          style.visibility = spot.radius > 0.5 ? "visible" : "hidden";
        };

        const follow = { duration: 0.28, ease: "power3", onUpdate: paint };
        const xTo = gsap.quickTo(spot, "x", follow);
        const yTo = gsap.quickTo(spot, "y", follow);
        const radiusTo = gsap.quickTo(spot, "radius", {
          duration: 0.35,
          ease: "power2.out",
          onUpdate: paint,
        });

        // The layer reaches `size` beyond the text, so the circle is never cut.
        const locate = (event) => {
          const box = text.getBoundingClientRect();
          return [event.clientX - box.left + size, event.clientY - box.top + size];
        };
        const onEnter = (event) => {
          const [x, y] = locate(event);
          // Passing a start value makes it open under the pointer.
          xTo(x, x);
          yTo(y, y);
          radiusTo(size / 2);
        };
        const onMove = (event) => {
          const [x, y] = locate(event);
          xTo(x);
          yTo(y);
        };
        const onLeave = () => radiusTo(0);

        text.addEventListener("pointerenter", onEnter);
        text.addEventListener("pointermove", onMove);
        text.addEventListener("pointerleave", onLeave);
        return () => {
          text.removeEventListener("pointerenter", onEnter);
          text.removeEventListener("pointermove", onMove);
          text.removeEventListener("pointerleave", onLeave);
          style.visibility = "hidden";
        };
      });
    },
    { dependencies: [size], revertOnUpdate: true },
  );

  return (
    <span ref={root} className={`relative inline-block ${className}`}>
      {children}
      <span
        ref={layer}
        data-spotlight-layer
        aria-hidden="true"
        style={{ inset: -size, padding: size, visibility: "hidden" }}
        className="spotlight-layer pointer-events-none absolute z-10 hidden bg-ink text-canvas select-none motion-safe:pointer-fine:block"
      >
        {children}
      </span>
    </span>
  );
}
