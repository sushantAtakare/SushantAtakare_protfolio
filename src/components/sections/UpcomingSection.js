/** Temporary anchor target. Replace each one with its real section. */
export default function UpcomingSection({ id, title }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line py-16 md:py-24">
        <h2 id={`${id}-title`} className="text-heading">
          {title}
        </h2>
        <p className="text-ink-faint">In progress</p>
      </div>
    </section>
  );
}
