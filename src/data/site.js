/** Site-wide content. Edit this file to personalise the portfolio. */
export const site = {
  name: "Sushant Atakare",
  roles: ["React Native Developer", "Full Stack Developer"],
  description:
    "Portfolio of Sushant Atakare, React Native Developer and Full Stack Developer.",
  intro:
    "I build mobile apps with React Native, and the web front ends, APIs and databases that sit behind them.",
  // Shown as a mailto link in the footer once set.
  email: "",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

/** Entries without an href render as plain text, so there are no dead links. */
export const socialLinks = [
  { label: "GitHub", href: "https://github.com/sushantAtakare" },
  { label: "LinkedIn", href: "" },
  { label: "X", href: "" },
];

/** Anchor targets for sections that are not built yet. */
export const upcomingSections = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
];
