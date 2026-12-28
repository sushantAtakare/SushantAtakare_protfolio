import ScrollPath from "@/components/animations/ScrollPath";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

export default function HomePage() {
  return (
    <div className="relative isolate overflow-x-clip">
      <ScrollPath />
      {/* Small screens use one straight lane in the page gutter. */}
      <span
        data-path-lane
        className="path-lane absolute top-32 bottom-0 left-[calc(var(--gutter)/2)] md:top-40 lg:hidden"
      />

      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}
