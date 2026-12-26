"use client";

import { LottieInteractions, LottieLight, lottieInView } from "lottie-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const playInView = [lottieInView()];
const noInteractions = [];

/** Use LottieAnimation instead, which loads this file on demand. */
export default function LottiePlayer({ src, loop }) {
  const reducedMotion = useReducedMotion();

  return (
    <LottieInteractions interactions={reducedMotion ? noInteractions : playInView}>
      <LottieLight src={src} loop={loop} autoplay={false} className="size-full" />
    </LottieInteractions>
  );
}
