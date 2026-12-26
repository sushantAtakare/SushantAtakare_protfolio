"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// The inline script only needs to run from the server HTML, before first paint.
// Marking it inert in the browser avoids React's warning about script tags.
const scriptProps = {
  type: typeof window === "undefined" ? "text/javascript" : "text/plain",
};

export default function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
