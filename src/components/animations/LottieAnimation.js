"use client";

import dynamic from "next/dynamic";

const LottiePlayer = dynamic(() => import("./LottiePlayer"), { ssr: false });

/**
 * Plays a Lottie file while it is on screen. The Lottie engine is only
 * downloaded by pages that render this component.
 *
 * Set a size with className: the wrapper holds that space while the player
 * loads, so nothing shifts and ScrollTrigger positions stay correct. Add a
 * label if the animation carries meaning.
 *
 * <LottieAnimation src="/animations/example.json" className="size-64" />
 */
export default function LottieAnimation({ src, loop = true, label, className }) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return (
    <div className={className} {...a11y}>
      <LottiePlayer src={src} loop={loop} />
    </div>
  );
}
