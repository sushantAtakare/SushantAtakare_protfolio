import DrawSvg from "@/components/animations/DrawSvg";
import SpotlightText from "@/components/animations/SpotlightText";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications, education, research } from "@/data/portfolio";

/** Tilted orbits around a centre, after the research topic. */
function OrbitArt({ className }) {
  return (
    <DrawSvg
      viewBox="0 0 400 400"
      fill="none"
      strokeWidth="1.5"
      stagger={0.15}
      aria-hidden="true"
      className={`stroke-ink/40 ${className}`}
    >
      {[0, 60, 120].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <ellipse cx="200" cy="200" rx="184" ry="70" />
          <circle data-static cx="384" cy="200" r="6" className="fill-ink stroke-none" />
        </g>
      ))}
      <circle cx="200" cy="200" r="34" />
      <circle data-static cx="200" cy="200" r="18" className="fill-accent stroke-none" />
    </DrawSvg>
  );
}

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-20 lg:py-36">
      <div className="shell relative">
        <span
          data-path-lane
          className="path-lane absolute inset-y-0 left-[calc(var(--gutter)/2)] hidden lg:block"
        />

        <SectionHeading id="education-title">Education</SectionHeading>
        <div className="mt-10 grid gap-14 md:grid-cols-2 md:gap-10 lg:mt-16">
          {education.map((entry) => (
            <article key={entry.degree} className="border-t border-line-strong pt-6">
              <h3 className="text-title">{entry.degree}</h3>
              <p className="mt-6 flex items-baseline gap-3 font-display">
                <span className="text-[clamp(4rem,3rem+4vw,7rem)] leading-none font-medium tracking-[-0.05em]">
                  <SpotlightText>{entry.cgpa}</SpotlightText>
                </span>
                <span className="text-title text-ink-muted">CGPA</span>
              </p>
              <p className="mt-6 flex flex-wrap gap-x-6 text-lead font-semibold">
                {entry.honours.map((honour) => (
                  <span key={honour}>{honour}</span>
                ))}
              </p>
              <p className="mt-2 text-ink-muted">
                {entry.college}
                <br />
                {entry.university}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-24 grid items-center gap-10 lg:mt-40 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <h2 data-path-node className="text-title text-ink-muted">
              Research, {research.status.toLowerCase()}
            </h2>
            <p className="mt-5 max-w-[26ch] font-display text-heading text-balance">
              <SpotlightText size={104}>{research.title}</SpotlightText>
            </p>
            <p className="mt-6 max-w-[60ch] text-lead text-ink-muted">{research.description}</p>
          </div>
          <OrbitArt className="mx-auto w-full max-w-[17rem] overflow-visible lg:col-span-4 lg:max-w-[22rem]" />
        </div>

        <div className="mt-24 grid gap-6 lg:mt-36 lg:grid-cols-12 lg:gap-8">
          <h2 data-path-node className="self-start text-title lg:col-span-4 lg:pt-4">
            Certifications
          </h2>
          <ul className="lg:col-span-8">
            {certifications.map(({ title, issuer }) => (
              <li
                key={title}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-line py-5"
              >
                <span className="text-lead font-semibold">{title}</span>
                <span className="text-ink-muted">{issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
