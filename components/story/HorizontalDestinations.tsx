"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { destinations } from "@/config/data";

function ProgressDot({
  index,
  scrollYProgress,
  total,
}: {
  index: number;
  scrollYProgress: MotionValue<number>;
  total: number;
}) {
  const opacity = useTransform(
    scrollYProgress,
    [
      Math.max(0, (index - 0.5) / total),
      index / total,
      Math.min(1, (index + 0.5) / total),
    ],
    [0.3, 1, 0.3]
  );
  return <motion.div className="w-2 h-2 rounded-full bg-white" style={{ opacity }} />;
}

export function HorizontalDestinations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(destinations.length - 1) * 100}%`]
  );

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] overflow-hidden bg-charcoal-950"
      aria-label="Destinations showcase"
    >
      <div className="sticky top-0 z-10 pt-8 pb-4 px-8 md:px-16">
        <span className="overline text-gold-400">Explore</span>
        <h2 className="text-display-sm font-display font-semibold text-white mt-2">
          Our Destinations
        </h2>
      </div>

      <div className="absolute inset-0 top-24">
        <motion.div className="flex h-full" style={{ x }}>
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="relative w-full h-full flex-shrink-0 flex items-center justify-center p-8 md:p-16"
            >
              <div className="relative w-full max-w-6xl aspect-[16/9] rounded-xl overflow-hidden">
                <Image
                  src={destination.heroImage}
                  alt={destination.name}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-charcoal-950/30" />
                <div className="absolute inset-0 flex items-end p-8 md:p-12">
                  <div>
                    <span className="overline text-gold-400 block mb-2">
                      {destination.country}
                    </span>
                    <h3 className="text-display-sm font-display font-bold text-white mb-2">
                      {destination.name}
                    </h3>
                    <p className="text-body text-white/70 max-w-md hidden md:block">
                      {destination.description}
                    </p>
                    <a
                      href={`/destinations/${destination.slug}`}
                      className="inline-flex items-center gap-2 mt-4 text-body-sm font-semibold text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      Explore {destination.name}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {destinations.map((_, i) => (
          <ProgressDot
            key={i}
            index={i}
            scrollYProgress={scrollYProgress}
            total={destinations.length}
          />
        ))}
      </div>
    </section>
  );
}
