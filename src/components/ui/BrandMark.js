/** Three stacked plates, a small version of the hero illustration. */
export default function BrandMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3.5 20.5 8 12 12.5 3.5 8Z" className="fill-accent stroke-accent" />
      <path d="M3.5 12 12 16.5 20.5 12" stroke="currentColor" />
      <path d="M3.5 16 12 20.5 20.5 16" stroke="currentColor" />
    </svg>
  );
}
