import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { site, socialLinks } from "@/data/site";

// Cached so the page stays static while the year still rolls over by itself.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer id="contact" className="border-t border-line">
      <div className="shell pt-20 pb-8 md:pt-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <h2 className="text-heading">Contact</h2>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-5 inline-block text-lead text-ink-muted transition-colors hover:text-ink"
              >
                {site.email}
              </a>
            ) : (
              <p className="mt-5 max-w-sm text-lead text-ink-muted">
                Email details are on the way. Until then, you can find me on
                GitHub.
              </p>
            )}
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
            {socialLinks.map(({ label, href }) => (
              <li key={label} className="text-control">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1"
                  >
                    {label}
                    <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="text-ink-faint">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-20 text-sm text-ink-faint">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
