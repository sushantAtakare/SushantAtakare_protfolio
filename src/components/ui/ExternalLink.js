import { ArrowUpRight } from "lucide-react";

export default function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`link-underline inline-flex items-center gap-1 text-control ${className}`}
    >
      {children}
      <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
