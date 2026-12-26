import { ArrowDown } from "lucide-react";
import StackVisual from "@/components/animations/StackVisual";
import ButtonLink from "@/components/ui/ButtonLink";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(26rem_22rem_at_50%_74%,var(--haze),transparent_70%)] lg:bg-[radial-gradient(60rem_42rem_at_76%_34%,var(--haze),transparent_70%)]"
      />

      {/* On large screens the name moves below the intro and the illustration. */}
      <div className="shell grid gap-y-8 pt-32 pb-16 md:pt-40 lg:min-h-svh lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-y-4 lg:pt-28 lg:pb-10">
        <h1
          id="hero-title"
          className="-ml-[0.04em] text-display md:text-[min(12.4vw,11.25rem)] md:whitespace-nowrap lg:col-span-12 lg:row-start-2"
        >
          {site.name}
        </h1>

        <div className="flex flex-col items-start lg:col-span-5 lg:row-start-1 lg:justify-center">
          <p className="font-display text-title">
            {site.roles.map((role, index) => (
              <span key={role} className={index ? "text-ink-muted" : undefined}>
                {index > 0 && <span className="sr-only"> and </span>}
                <span className="block">{role}</span>
              </span>
            ))}
          </p>
          <p className="mt-5 max-w-[27rem] text-lead text-ink-muted">
            {site.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              View Projects
              <ArrowDown
                aria-hidden="true"
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact Me
            </ButtonLink>
          </div>
        </div>

        <div className="mt-6 flex justify-center lg:col-span-7 lg:row-start-1 lg:mt-0 lg:items-center">
          {/* Takes the height the name leaves free, so both fit on short laptops. */}
          <StackVisual className="h-auto w-full max-w-[26rem] overflow-visible lg:h-[clamp(16rem,100svh-12.4vw-10rem,37rem)] lg:w-auto lg:max-w-full" />
        </div>
      </div>
    </section>
  );
}
