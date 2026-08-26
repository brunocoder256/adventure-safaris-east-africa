"use client";

import dynamic from "next/dynamic";
import { Hero } from "@/components/hero";
import { EarthFallback } from "@/components/globe";
import { useDeviceQuality, useWebGLSupport } from "@/hooks/useDeviceQuality";

const EarthScene = dynamic(
  () =>
    import("@/components/globe/EarthScene").then((mod) => ({
      default: mod.EarthScene,
    })),
  {
    ssr: false,
    loading: () => null,
  }
);

export function HeroExperience() {
  const quality = useDeviceQuality();
  const webglSupported = useWebGLSupport();

  const show3D = webglSupported && quality !== "fallback";

  return (
    <section
      className="relative min-h-[100svh] overflow-hidden bg-charcoal-950"
      aria-label="Hero"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(/images/safari-hero.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-charcoal-950/50 to-charcoal-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-charcoal-950/30" />
      </div>

      {/* 3D Earth */}
      {show3D ? (
        <div className="absolute inset-0 z-[1] pointer-events-none lg:pointer-events-auto">
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[55%] xl:w-[50%]">
            <EarthScene quality={quality} />
          </div>
        </div>
      ) : (
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[55%] flex items-center justify-center z-[1] opacity-40 lg:opacity-70">
          <EarthFallback />
        </div>
      )}

      {/* Hero Content */}
      <Hero />
    </section>
  );
}
