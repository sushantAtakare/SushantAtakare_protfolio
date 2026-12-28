import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 lg:py-36">
      <div className="shell relative">
        <span
          data-path-lane
          className="path-lane absolute inset-y-0 right-[calc(var(--gutter)/2)] hidden lg:block"
        />

        <SectionHeading id="skills-title">Skills</SectionHeading>

        {/* Pointing at one group quiets the others. */}
        <dl className="group/list mt-10 lg:mt-16">
          {skills.map(({ category, items }) => (
            <div
              key={category}
              className="group/row grid gap-3 border-t border-line py-6 transition-opacity duration-300 pointer-fine:group-hover/list:opacity-35 pointer-fine:hover:opacity-100! lg:grid-cols-12 lg:gap-8 lg:py-8"
            >
              <dt className="text-lead font-semibold text-ink-muted transition-[color,translate] duration-300 group-hover/row:text-accent lg:col-span-4 lg:group-hover/row:translate-x-2">
                {category}
              </dt>
              <dd className="lg:col-span-8">
                <ul className="flex flex-wrap gap-x-7 gap-y-1.5 font-display text-title">
                  {items.map((item) => (
                    <li key={item} className="transition-colors duration-200 hover:text-accent">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
