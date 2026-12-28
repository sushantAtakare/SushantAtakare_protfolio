import { cacheLife } from "next/cache";
import { profile } from "@/data/portfolio";

// Cached so the page stays static while the year still rolls over by itself.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line-strong">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-sm text-ink-faint">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
