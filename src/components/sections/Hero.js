import { ArrowDown, MapPin } from "lucide-react";
import HeroIntro from "@/components/animations/HeroIntro";
import SpotlightText from "@/components/animations/SpotlightText";
import StackVisual from "@/components/animations/StackVisual";
import ButtonLink from "@/components/ui/ButtonLink";
import ExternalLink from "@/components/ui/ExternalLink";
import { profile, socialLinks } from "@/data/portfolio";

export default function Hero() {
  const [firstName, lastName] = profile.name.split(" ");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(26rem_22rem_at_50%_74%,var(--haze),transparent_70%)] lg:bg-[radial-gradient(56rem_42rem_at_82%_34%,var(--haze),transparent_70%)]"
      />

      {/* On large screens the name moves below the intro and the illustration. */}
      <HeroIntro className="shell grid gap-y-8 pt-32 pb-16 md:pt-40 lg:min-h-svh lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-y-4 lg:pt-28 lg:pb-10">
        <h1
          id="hero-title"
          data-intro="title"
          className="-ml-[0.04em] text-display md:text-[min(12.4vw,11.25rem)] md:whitespace-nowrap lg:col-span-12 lg:row-start-2"
        >
          <SpotlightText size={110}>
            {firstName}
            {/* The scroll path starts here and runs between the two words. */}
            <span className="relative">
              {" "}
              <span data-path-lane className="path-lane absolute bottom-0 left-1/2 hidden h-[58svh] lg:block" />
            </span>
            {lastName}
          </SpotlightText>
        </h1>

        <div className="flex flex-col items-start lg:col-span-5 lg:row-start-1 lg:justify-center">
          <p data-intro="item" className="font-display text-title">
            {profile.roles.map((role, index) => (
              <span key={role} className={`block ${index ? "text-ink-muted" : ""}`}>
                {index > 0 && <span className="sr-only">and </span>}
                <SpotlightText size={76}>{role}</SpotlightText>
              </span>
            ))}
          </p>
          <p data-intro="item" className="mt-5 max-w-[27rem] text-lead text-ink-muted">
            {profile.intro}
          </p>
          <div data-intro="item" className="mt-7 flex flex-wrap gap-3">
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
          <ul data-intro="item" className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <li className="flex items-center gap-1.5 text-control text-ink-muted">
              <MapPin aria-hidden="true" size={16} strokeWidth={1.75} className="text-accent" />
              {profile.location}
            </li>
            {socialLinks.map((link) => (
              <li key={link.label}>
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-intro="art"
          className="mt-6 flex justify-center lg:col-span-7 lg:row-start-1 lg:mt-0 lg:items-center lg:justify-end"
        >
          {/* Takes the height the name leaves free, so both fit on short laptops. */}
          <StackVisual className="h-auto w-full max-w-[26rem] overflow-visible lg:h-[clamp(16rem,100svh-12.4vw-10rem,37rem)] lg:w-auto lg:max-w-full" />
        </div>
      </HeroIntro>
    </section>
  );
}
