"use client";

import { useRef } from "react";
import { MOTION_OK } from "@/lib/animations";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const LANES = "[data-path-lane]:not([data-spotlight-layer] *)";
const NODES = "[data-path-node]";
const SAMPLE_STEP = 8;
const TRAIL_LENGTH = 520;

/** Reads the visible lanes, relative to the container, from top to bottom. */
function readLanes(container, origin) {
  return [...container.querySelectorAll(LANES)]
    .filter((lane) => lane.getClientRects().length > 0)
    .map((lane) => {
      const box = lane.getBoundingClientRect();
      return {
        x: box.left + box.width / 2 - origin.left,
        top: box.top - origin.top,
        bottom: box.bottom - origin.top,
      };
    })
    .sort((a, b) => a.top - b.top);
}

/** Runs straight down each lane and joins neighbours with an S-curve. */
function buildPath(lanes) {
  return lanes.reduce((d, lane, index) => {
    if (index === 0) return `M${lane.x} ${lane.top}V${lane.bottom}`;
    const previous = lanes[index - 1];
    const bend = (lane.top - previous.bottom) * 0.55;
    return `${d}C${previous.x} ${previous.bottom + bend} ${lane.x} ${lane.top - bend} ${lane.x} ${lane.top}V${lane.bottom}`;
  }, "");
}

/** Samples the path once, so scrolling never has to query SVG geometry. */
function samplePath(path) {
  const total = path.getTotalLength();
  const count = Math.ceil(total / SAMPLE_STEP);
  return Array.from({ length: count + 1 }, (_, index) => {
    const length = (total * index) / count;
    const { x, y } = path.getPointAtLength(length);
    return { length, x, y };
  });
}

/** Finds the point at a given height. The path only ever travels downward. */
function pointAtY(samples, y) {
  let low = 0;
  let high = samples.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (samples[middle].y <= y) low = middle;
    else high = middle;
  }
  const a = samples[low];
  const b = samples[high];
  const mix = gsap.utils.clamp(0, 1, (y - a.y) / (b.y - a.y || 1));
  return {
    x: a.x + (b.x - a.x) * mix,
    y: a.y + (b.y - a.y) * mix,
    length: a.length + (b.length - a.length) * mix,
  };
}

/**
 * One line that draws itself down the page with an orb at its tip.
 *
 * Its coordinates come from the layout. Any element marked data-path-lane is a
 * stretch the line runs along, and data-path-node adds a marker level with
 * that element. Show or hide lanes per breakpoint to change the route.
 * Must be rendered inside the positioned container it should span.
 */
export default function ScrollPath() {
  const svgRef = useRef(null);

  useGSAP(
    () => {
      const svg = svgRef.current;
      const container = svg.parentElement;
      const [track, trail] = svg.querySelectorAll("path");
      const nodeGroup = svg.querySelector("[data-nodes]");
      const orb = svg.querySelector("[data-orb]");
      const gradient = svg.querySelector("linearGradient");

      let samples = [];
      let nodes = [];
      let builtSize = "";

      const measure = () => {
        const origin = container.getBoundingClientRect();
        builtSize = `${container.offsetWidth}x${container.offsetHeight}`;

        const lanes = readLanes(container, origin);
        if (lanes.length === 0) return;
        const nodeHeights = [...container.querySelectorAll(NODES)].map((element) => {
          const box = element.getBoundingClientRect();
          return box.top + box.height / 2 - origin.top;
        });

        const d = buildPath(lanes);
        track.setAttribute("d", d);
        trail.setAttribute("d", d);
        samples = samplePath(track);
        trail.style.strokeDasharray = samples.at(-1).length;

        nodes = nodeHeights.map((height) => {
          const { x, y, length } = pointAtY(samples, height);
          const element = document.createElementNS(svg.namespaceURI, "circle");
          element.setAttribute("class", "path-node");
          element.setAttribute("cx", x);
          element.setAttribute("cy", y);
          element.setAttribute("r", 4.5);
          return { element, length };
        });
        nodeGroup.replaceChildren(...nodes.map((node) => node.element));
      };

      const render = (progress) => {
        if (samples.length === 0) return;
        const start = samples[0].y;
        const end = samples.at(-1).y;
        const { x, y, length } = pointAtY(samples, start + (end - start) * progress);

        trail.style.strokeDashoffset = samples.at(-1).length - length;
        gradient.setAttribute("y1", y - TRAIL_LENGTH);
        gradient.setAttribute("y2", y);
        orb.setAttribute("transform", `translate(${x} ${y})`);
        nodes.forEach((node) => {
          node.element.classList.toggle("is-passed", node.length <= length + 1);
        });
      };

      // Content can change height without a window resize, e.g. on font load.
      const observer = new ResizeObserver(() => {
        const size = `${container.offsetWidth}x${container.offsetHeight}`;
        if (size !== builtSize) ScrollTrigger.refresh();
      });

      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onRefresh: (self) => {
            measure();
            render(self.progress);
          },
          onUpdate: (self) => render(self.progress),
        });
        gsap.to([trail, orb], { opacity: 1, duration: 0.8, delay: 0.9 });
      });
      // Reduced motion: the line and markers stay, without the moving parts.
      media.add("(prefers-reduced-motion: reduce)", () => {
        ScrollTrigger.create({ start: 0, end: "max", onRefresh: measure });
      });
      observer.observe(container);

      return () => observer.disconnect();
    },
    { scope: svgRef },
  );

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      fill="none"
      className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible"
    >
      <defs>
        <linearGradient id="path-trail" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--path-trail)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
        <radialGradient id="path-glow">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.5" />
          <stop offset="0.4" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path className="stroke-line" strokeWidth="1.5" />
      <path className="opacity-0" stroke="url(#path-trail)" strokeWidth="1.75" strokeLinecap="round" />
      <g data-nodes />
      <g data-orb className="opacity-0">
        <circle fill="url(#path-glow)" className="[r:16px] lg:[r:28px]" />
        <circle className="fill-accent [r:4px] lg:[r:5px]" />
      </g>
    </svg>
  );
}
