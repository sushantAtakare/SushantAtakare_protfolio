import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 lg:py-36">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            id="experience-title"
            marker={false}
            className="lg:sticky lg:top-32"
          >
            Experience
          </SectionHeading>
        </div>

        {/* On large screens the scroll path is the timeline's spine. */}
        <ol className="relative space-y-16 lg:col-span-8 lg:space-y-28 lg:pl-16">
          <li aria-hidden="true" className="contents">
            <span data-path-lane className="path-lane absolute inset-y-0 left-0 hidden lg:block" />
          </li>
          {experience.map((job) => (
            <li key={job.company}>
              <h3 data-path-node className="text-title">
                {job.role}
              </h3>
              <p className="mt-1.5 text-lead font-semibold text-accent">{job.company}</p>
              <p className="mt-1 flex flex-wrap gap-x-5 text-ink-faint">
                <span>{job.period}</span>
                <span>{job.location}</span>
              </p>
              <ul className="mt-6 max-w-[66ch] list-disc space-y-2.5 pl-4.5 text-ink-muted marker:text-ink-faint">
                {job.responsibilities.map((item) => (
                  <li key={item} className="pl-1.5">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
