import { HeroExperience } from "@/components/hero/HeroExperience";
import { AfricaReveal } from "@/components/story/AfricaReveal";
import { EastAfricaReveal } from "@/components/story/EastAfricaReveal";
import { FullScreenImage } from "@/components/story/FullScreenImage";
import { ImageReveal } from "@/components/story/ImageReveal";
import { DestinationsSection } from "@/components/destinations/DestinationsSection";
import { HorizontalDestinations } from "@/components/story/HorizontalDestinations";
import { SafarisSection } from "@/components/safari/SafarisSection";
import { ExperiencesSection } from "@/components/experiences/ExperiencesSection";
import { FinalCTA } from "@/components/cta/FinalCTA";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <HeroExperience />
      <AfricaReveal />
      <EastAfricaReveal />

      <FullScreenImage
        src="/images/safari-landscape-01.jpg"
        alt="Vast savanna landscape"
        quote="The wild is waiting."
      />

      <DestinationsSection />

      <ImageReveal
        src="/images/safari-wildlife-01.jpg"
        alt="Wildlife on the savanna"
        caption="Every horizon tells a story"
      />

      <HorizontalDestinations />

      <SafarisSection />

      <FullScreenImage
        src="/images/safari-gorilla.jpg"
        alt="Mountain gorilla in the forest"
        quote="Beyond the ordinary."
        quotePosition="left"
      />

      <ExperiencesSection />
      <FinalCTA />
    </div>
  );
}
