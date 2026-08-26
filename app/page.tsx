import { HeroExperience } from "@/components/hero/HeroExperience";
import { AfricaReveal } from "@/components/story/AfricaReveal";
import { EastAfricaReveal } from "@/components/story/EastAfricaReveal";
import { DestinationsSection } from "@/components/destinations/DestinationsSection";
import { ExperiencesSection } from "@/components/experiences/ExperiencesSection";
import { FinalCTA } from "@/components/cta/FinalCTA";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <HeroExperience />
      <AfricaReveal />
      <EastAfricaReveal />
      <DestinationsSection />
      <ExperiencesSection />
      <FinalCTA />
    </div>
  );
}
