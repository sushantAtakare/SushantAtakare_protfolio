"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const TRANSITION_MS = 500;

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function toggleTheme() {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => root.classList.remove("theme-transition"),
      TRANSITION_MS,
    );
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  // Both icons are always rendered and CSS picks one, so the server markup
  // matches the client whatever the saved theme is.
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="relative grid size-11 cursor-pointer place-items-center rounded-control text-ink-muted transition-colors hover:bg-line hover:text-ink"
    >
      <Sun
        data-theme-icon
        aria-hidden="true"
        size={19}
        strokeWidth={1.75}
        className="col-start-1 row-start-1 transition duration-500 dark:scale-50 dark:rotate-90 dark:opacity-0"
      />
      <Moon
        data-theme-icon
        aria-hidden="true"
        size={19}
        strokeWidth={1.75}
        className="col-start-1 row-start-1 scale-50 -rotate-90 opacity-0 transition duration-500 dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </button>
  );
}
