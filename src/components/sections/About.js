import SpotlightText from "@/components/animations/SpotlightText";
import SectionHeading from "@/components/ui/SectionHeading";
import { about } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 lg:py-36">
      <div className="shell relative">
        <span
          data-path-lane
          className="path-lane absolute inset-y-0 right-[calc(var(--gutter)/2)] hidden lg:block"
        />

        <SectionHeading id="about-title">About</SectionHeading>

        <p className="mt-8 max-w-[24ch] font-display text-[clamp(1.75rem,1rem+3.4vw,4rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-ink-muted lg:mt-12">
          <SpotlightText size={110}>{about.statement}</SpotlightText>
        </p>

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 text-lead text-ink-muted lg:col-span-6">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[60ch]">
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
            {about.focus.map((item) => (
              <li key={item} className="border-t border-line py-3 text-control">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
