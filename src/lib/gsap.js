/**
 * The only place GSAP is configured. Import gsap, ScrollTrigger and useGSAP
 * from here, never from the packages, so plugins are always registered.
 */
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

gsap.defaults({ duration: 0.8, ease: "power3.out" });

export { gsap, ScrollTrigger, useGSAP };
