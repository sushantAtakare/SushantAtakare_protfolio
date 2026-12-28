import ProjectArt from "@/components/animations/ProjectArt";
import SpotlightText from "@/components/animations/SpotlightText";
import ExternalLink from "@/components/ui/ExternalLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/portfolio";

function Project({ project, flipped }) {
  return (
    <article
      className={`group grid gap-8 lg:items-center lg:gap-0 ${
        flipped
          ? "lg:grid-cols-[minmax(0,5fr)_8rem_minmax(0,6fr)]"
          : "lg:grid-cols-[minmax(0,6fr)_8rem_minmax(0,5fr)]"
      }`}
    >
      <div
        className={`overflow-hidden rounded-surface border border-line bg-[linear-gradient(150deg,var(--plate-near),var(--plate-far))] transition-colors duration-500 group-hover:border-line-strong ${
          flipped ? "lg:order-3" : ""
        }`}
      >
        <ProjectArt
          name={project.art}
          className="h-auto w-full p-4 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035] sm:p-8"
        />
      </div>

      {/* The scroll path passes between the artwork and the text. */}
      <span
        data-path-lane
        className="path-lane hidden self-stretch justify-self-center lg:order-2 lg:block"
      />

      <div className={flipped ? "lg:order-1" : "lg:order-3"}>
        <h3 data-path-node className="text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.03em]">
          <SpotlightText size={90}>{project.title}</SpotlightText>
        </h3>
        <p className="mt-4 text-lead text-ink-muted">{project.description}</p>

        <h4 className="mt-7 text-control">Key contributions</h4>
        <ul className="mt-2.5 list-disc space-y-1 pl-4.5 text-ink-muted marker:text-accent">
          {project.contributions.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ul>

        <ul aria-label="Technologies" className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-md border border-line px-2.5 py-1 text-sm font-medium text-ink-muted transition-colors duration-300 group-hover:border-line-strong group-hover:text-ink"
            >
              {technology}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <ul className="mt-7 flex flex-wrap gap-6">
            {project.links.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 lg:py-36">
      <div className="shell">
        <SectionHeading id="projects-title">Projects</SectionHeading>
        <div className="mt-12 space-y-24 lg:mt-20 lg:space-y-40">
          {projects.map((project, index) => (
            <Project key={project.title} project={project} flipped={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
