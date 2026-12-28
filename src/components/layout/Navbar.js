"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { navLinks, profile } from "@/data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    }
    function onPointerDown(event) {
      if (!headerRef.current?.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  const MenuIcon = isOpen ? X : Menu;

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-3 z-50 md:top-5">
      <div className="shell">
        <div className="glass rounded-surface">
          <div className="flex h-15 items-center justify-between pr-2 pl-4 md:pl-5">
            <a
              href="#home"
              className="flex items-center gap-2.5 rounded-control font-display font-medium tracking-tight whitespace-nowrap md:text-[1.0625rem]"
            >
              <BrandMark className="size-6" />
              {profile.name}
            </a>

            <div className="flex items-center gap-1 md:gap-5">
              <nav aria-label="Main" className="hidden md:block">
                <ul className="flex items-center gap-5 lg:gap-8">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="link-underline text-control text-ink-muted transition-colors duration-300 hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <ThemeToggle />

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="grid size-11 cursor-pointer place-items-center rounded-control text-ink transition-colors hover:bg-line md:hidden"
              >
                <MenuIcon aria-hidden="true" size={21} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div
            id="mobile-menu"
            inert={!isOpen}
            className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
              isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <nav aria-label="Mobile" className="overflow-hidden">
              <ul className="mx-4 border-t border-line py-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-control py-2.5 font-display text-title transition-colors hover:text-accent focus-visible:-outline-offset-2"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
