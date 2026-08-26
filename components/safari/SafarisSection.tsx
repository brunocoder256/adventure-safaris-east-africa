"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { packages } from "@/config/data";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

const featuredSafari = packages.find((p) => p.featured);
const otherSafaris = packages.filter((p) => !p.featured);

function FeaturedSafari() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (!featuredSafari) return null;

  return (
    <motion.div
      ref={ref}
      className="relative rounded-2xl overflow-hidden group"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: easeOut }}
    >
      <Link href={`/safaris/${featuredSafari.slug}`} className="block">
        <div className="relative aspect-[16/9] md:aspect-[21/9]">
          <Image
            src={featuredSafari.heroImage}
            alt={featuredSafari.description}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/85 via-charcoal-950/50 to-transparent" />
        </div>

        <div className="absolute inset-0 flex items-end p-8 md:p-12 lg:p-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="overline text-gold-400">Featured Safari</span>
              <span className="h-px w-8 bg-gold-400/50" />
              <span className="text-caption text-white/50">{featuredSafari.duration}</span>
            </div>
            <h3 className="text-display-sm font-display font-semibold text-white mb-4">
              {featuredSafari.name}
            </h3>
            <p className="text-body-lg text-white/70 mb-6 hidden md:block max-w-xl">
              {featuredSafari.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {featuredSafari.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-caption font-medium bg-white/10 text-white/80 rounded-full backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 text-body font-semibold text-gold-400 group-hover:text-gold-300 transition-colors">
              Explore Safari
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
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function SafariCard({
  safari,
  index,
}: {
  safari: (typeof packages)[0];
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
      <Link href={`/safaris/${safari.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={safari.heroImage}
            alt={safari.description}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-caption font-medium bg-charcoal-950/70 text-white rounded-full backdrop-blur-sm">
              {safari.duration}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-6">
          <span className="overline text-forest-700">{safari.country}</span>
          <h4 className="text-heading font-display font-semibold text-foreground">
            {safari.name}
          </h4>
          <p className="text-body-sm text-muted line-clamp-2">
            {safari.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-1">
            {safari.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-caption font-medium bg-sand-100 text-sand-700 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 mt-2 text-body-sm font-semibold text-forest-800 group-hover:text-forest-600 transition-colors">
            View Safari
            <svg
              width="14"
              height="14"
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
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function SafarisSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="safaris"
      ref={sectionRef}
      className="section-spacing bg-background"
      aria-labelledby="safaris-heading"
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
            <span className="overline block mb-4">Safari Packages</span>
            <h2
              id="safaris-heading"
              className="heading-display text-foreground mb-6"
            >
              Curated Safaris
            </h2>
            <p className="body-lead max-w-2xl">
              Thoughtfully designed safari itineraries that take you to the
              heart of East Africa. Each journey is crafted to deliver
              extraordinary wildlife encounters.
            </p>
          </motion.div>

          {/* Featured Safari */}
          <FeaturedSafari />

          {/* Safari Grid */}
          {otherSafaris.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherSafaris.map((safari, i) => (
                <SafariCard key={safari.id} safari={safari} index={i} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
