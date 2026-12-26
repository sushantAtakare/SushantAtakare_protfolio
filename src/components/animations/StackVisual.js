"use client";

import { useRef } from "react";
import { MOTION_OK, scrubTo } from "@/lib/animations";
import { gsap, useGSAP } from "@/lib/gsap";

// Projects flat artwork onto an isometric plane.
const ISOMETRIC = "matrix(0.866 0.5 -0.866 0.5 0 0)";
const PLATE = { x: -130, y: -130, width: 260, height: 260, rx: 26 };

/**
 * One glass layer. The nested groups keep three transforms independent:
 * position (static), data-spread (scroll) and data-drift (idle movement).
 */
function Plate({ y, label, connector = false, children }) {
  return (
    <g transform={`translate(280 ${y})`}>
      <g data-spread>
        <g data-drift>
          <g transform="translate(0 11)">
            <rect {...PLATE} transform={ISOMETRIC} className="fill-none stroke-plate-edge" />
          </g>
          <g transform={ISOMETRIC}>
            <rect {...PLATE} fill="url(#plate-fill)" className="stroke-plate-edge" />
            <g className="stroke-ink/45" strokeWidth="1.5">
              {children}
            </g>
            <text x="-106" y="115" className="fill-ink-muted font-sans text-[14px] font-semibold">
              {label}
            </text>
          </g>
          {connector && (
            <>
              <circle r="4" className="fill-ink" />
              <path d="M0 0V-150" className="stroke-ink/35" strokeWidth="1.5" strokeDasharray="2 6" />
              <path data-signal d="M0 0V-22" className="stroke-accent opacity-0" strokeWidth="3.5" />
            </>
          )}
        </g>
      </g>
    </g>
  );
}

/** App screen, services and data as stacked layers, with a signal rising through them. */
export default function StackVisual({ className }) {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia(root).add(MOTION_OK, () => {
        // Drawn bottom to top: data, services, interface.
        const [data, , app] = gsap.utils.toArray("[data-spread]");
        const [fromData, fromServices] = gsap.utils.toArray("[data-signal]");

        const signal = gsap
          .timeline({ repeat: -1, repeatDelay: 1.6 })
          .set("[data-screen]", { opacity: 0.3 });

        [fromData, fromServices].forEach((path) => {
          signal
            .fromTo(path, { y: 0 }, { y: -118, duration: 0.9, ease: "power1.inOut" })
            .to(path, { opacity: 1, duration: 0.2 }, "<")
            .to(path, { opacity: 0, duration: 0.2 }, ">-0.2");
        });
        signal
          .to("[data-screen]", { opacity: 1, duration: 0.35 })
          .to("[data-screen]", { opacity: 0.3, duration: 1.4, ease: "power1.inOut" }, "+=0.9");

        // One parent timeline, so everything pauses once the hero is off screen.
        const idle = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play pause resume pause",
          },
        });
        gsap.utils.toArray("[data-drift]").forEach((layer, index) => {
          idle.to(
            layer,
            { y: -9, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1 },
            index * 0.6,
          );
        });
        idle.add(signal, 0.6);

        // The layers separate as the surrounding section scrolls away. Selector
        // strings only match inside the SVG here, so pass the element itself.
        const trigger = { trigger: root.current.closest("section") };
        scrubTo(app, { y: -44 }, trigger);
        scrubTo(data, { y: 44 }, trigger);
      });
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      viewBox="40 24 480 602"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Three stacked glass layers: a mobile app screen on top, services in the middle and data at the base."
      className={className}
    >
      <defs>
        <linearGradient id="plate-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--plate-near)" />
          <stop offset="1" stopColor="var(--plate-far)" />
        </linearGradient>
      </defs>

      <Plate y={472} label="Data" connector>
        <rect x="-96" y="-96" width="192" height="176" rx="10" />
        <path d="M-96-52H96M-96-8H96M-96 36H96M-40-96V80" />
      </Plate>

      <Plate y={320} label="Services" connector>
        <path d="M-48 0H0M0 0V-62H44M0 0V56H44" />
        <rect x="-104" y="-22" width="56" height="44" rx="8" />
        <rect x="44" y="-84" width="56" height="44" rx="8" />
        <rect x="44" y="34" width="56" height="44" rx="8" />
      </Plate>

      <Plate y={168} label="Interface">
        <rect x="-56" y="-108" width="112" height="198" rx="18" />
        <path d="M-12-95H12M-38-70H4" />
        <rect
          data-screen
          x="-40"
          y="-54"
          width="80"
          height="54"
          rx="8"
          className="fill-accent stroke-none"
        />
        <path d="M-38 18H38M-38 34H20M-38 50H30" />
        <path d="M-14 77H14" strokeWidth="2.5" />
      </Plate>
    </svg>
  );
}
