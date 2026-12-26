import Hero from "@/components/sections/Hero";
import UpcomingSection from "@/components/sections/UpcomingSection";
import { upcomingSections } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      {upcomingSections.map((section) => (
        <UpcomingSection key={section.id} {...section} />
      ))}
    </>
  );
}
