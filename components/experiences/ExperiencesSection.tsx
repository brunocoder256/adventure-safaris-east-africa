"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { experiences } from "@/config/data";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

const featured = experiences.find((e) => e.id === "gorilla-trekking");
const gridExperiences = experiences.filter((e) => e.id !== "gorilla-trekking");

function FeaturedExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (!featured) return null;

  return (
    <motion.div
      ref={ref}
      className="relative rounded-2xl overflow-hidden group"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: easeOut }}
    >
      <div className="relative aspect-[16/9] md:aspect-[21/9]">
        <Image
          src={featured.image}
          alt={featured.description}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-charcoal-950/40 to-transparent" />
      </div>

      <div className="absolute inset-0 flex items-end p-8 md:p-12 lg:p-16">
        <div className="max-w-xl">
          <span className="overline block mb-3">Featured Experience</span>
          <h3 className="text-display-sm font-display font-semibold text-white mb-4">
            {featured.name}
          </h3>
          <p className="text-body-lg text-white/70 mb-6 hidden md:block">
            {featured.description}
          </p>
          <a
            href={`/experiences/${featured.slug}`}
            className="inline-flex items-center gap-2 text-body font-semibold text-gold-400 hover:text-gold-300 transition-colors group/cta"
          >
            Discover More
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-hover/cta:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function ExperienceCard({
  experience,
  index,
}: {
  experience: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={ref}
      className="group relative flex flex-col bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-normal"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: easeOut, delay: index * 0.08 }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={experience.image}
          alt={experience.description}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-col gap-3 p-6">
        <h4 className="text-heading font-display font-semibold text-foreground">
          {experience.name}
        </h4>
        <p className="text-body-sm text-muted line-clamp-2">
          {experience.description}
        </p>
        <a
          href={`/experiences/${experience.slug}`}
          className="inline-flex items-center gap-2 mt-2 text-body-sm font-semibold text-forest-800 hover:text-forest-600 transition-colors group/link"
        >
          Explore
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover/link:translate-x-1"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>
    </motion.article>
  );
}

export function ExperiencesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="section-spacing bg-sand-50"
      aria-labelledby="experiences-heading"
    >
      <Container>
        <div className="flex flex-col gap-16">
          {/* Section Header */}
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <span className="overline block mb-4">Experiences</span>
            <h2
              id="experiences-heading"
              className="heading-display text-foreground mb-6"
            >
              Safari Experiences
            </h2>
            <p className="body-lead max-w-2xl">
              From intimate gorilla encounters to vast savanna wildlife
              adventures — discover what makes East Africa extraordinary.
            </p>
          </motion.div>

          {/* Featured Experience */}
          <FeaturedExperience />

          {/* Experience Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridExperiences.map((experience, i) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                index={i}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
