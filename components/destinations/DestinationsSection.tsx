"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { destinations } from "@/config/data";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

function DestinationCard({
  destination,
  index,
}: {
  destination: (typeof destinations)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const isReversed = index % 2 !== 0;

  return (
    <motion.article
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        isReversed ? "lg:direction-rtl" : ""
      }`}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: easeOut, delay: 0.1 }}
    >
      {/* Image */}
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-xl ${
          isReversed ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={destination.heroImage}
          alt={`${destination.name} — ${destination.description}`}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div
        className={`flex flex-col gap-4 ${
          isReversed ? "lg:order-1 lg:text-right lg:items-end" : ""
        }`}
      >
        <span className="overline">{destination.country}</span>
        <h3 className="text-display-sm font-display font-semibold text-foreground">
          {destination.name}
        </h3>
        <p className="body-lead max-w-lg">{destination.description}</p>

        <div className={`flex flex-wrap gap-2 mt-2 ${isReversed ? "lg:justify-end" : ""}`}>
          {destination.highlights.slice(0, 3).map((highlight) => (
            <span
              key={highlight}
              className="px-3 py-1.5 text-caption font-medium bg-sand-100 text-sand-800 rounded-full"
            >
              {highlight}
            </span>
          ))}
        </div>

        <a
          href={`/destinations/${destination.slug}`}
          className="inline-flex items-center gap-2 mt-4 text-body font-semibold text-forest-800 hover:text-forest-600 transition-colors group"
        >
          {destination.ctaLabel}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:translate-x-1"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>
    </motion.article>
  );
}

export function DestinationsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="destinations"
      ref={sectionRef}
      className="section-spacing bg-background"
      aria-labelledby="destinations-heading"
    >
      <Container>
        <div className="flex flex-col gap-20">
          {/* Section Header */}
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <span className="overline block mb-4">Destinations</span>
            <h2
              id="destinations-heading"
              className="heading-display text-foreground mb-6"
            >
              East Africa
            </h2>
            <p className="body-lead max-w-2xl">
              A continent of wild landscapes, ancient forests and
              unforgettable encounters. From the misty mountains of
              Uganda to the endless savannas of Kenya.
            </p>
          </motion.div>

          {/* Destination Cards */}
          {destinations.map((destination, i) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={i}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
