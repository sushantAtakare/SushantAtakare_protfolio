import { Manrope, Space_Grotesk } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/providers/SmoothScroll";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { profile } from "@/data/portfolio";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const title = `${profile.name} | ${profile.roles.join(" and ")}`;

export const metadata = {
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  openGraph: {
    type: "website",
    title,
    description: profile.description,
    siteName: profile.name,
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0f" },
  ],
};

export default function RootLayout({ children }) {
  // next-themes sets the theme class on <html> before React hydrates.
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body>
        <ThemeProvider>
          <SmoothScroll />
          <a
            href="#main"
            className="glass fixed top-3 left-3 z-60 -translate-y-20 rounded-control px-4 py-3 text-control focus:translate-y-0"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
