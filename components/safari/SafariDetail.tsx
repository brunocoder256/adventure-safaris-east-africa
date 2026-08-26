"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { packages } from "@/config/data";
import { safariWhatsAppLink } from "@/lib/whatsapp";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

function ItineraryDayItem({
  day,
  isLast,
}: {
  day: (typeof packages)[0]["itinerary"][0];
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="relative grid grid-cols-[auto_1fr] gap-6 md:gap-10 pb-12 last:pb-0"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: easeOut, delay: 0.1 }}
    >
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-forest-800 text-white flex items-center justify-center font-display font-semibold text-body-lg">
          {String(day.day).padStart(2, "0")}
        </div>
        {!isLast && <div className="w-px flex-1 bg-sand-200 mt-3" />}
      </div>
      <div className="pt-1 md:pt-2">
        <h4 className="text-heading font-display font-semibold text-foreground mb-2">
          {day.title}
        </h4>
        <p className="text-body text-muted mb-3">{day.description}</p>
        <div className="flex flex-wrap gap-2">
          {day.highlights.map((h) => (
            <span
              key={h}
              className="px-2.5 py-1 text-caption font-medium bg-sand-100 text-sand-700 rounded-full"
            >
              {h}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ItineraryTimeline({ itinerary }: { itinerary: (typeof packages)[0]["itinerary"] }) {
  return (
    <div className="relative">
      {itinerary.map((day, i) => (
        <ItineraryDayItem key={day.day} day={day} isLast={i === itinerary.length - 1} />
      ))}
    </div>
  );
}

export function SafariDetail({ slug }: { slug: string }) {
  const safari = packages.find((p) => p.slug === slug);

  if (!safari) {
    return (
      <Container>
        <div className="section-spacing text-center">
          <h1 className="heading-display text-foreground">Safari not found</h1>
          <Link href="/#safaris" className="text-body text-forest-800 hover:underline mt-4 block">
            View all safaris
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[60svh] md:h-[70svh] overflow-hidden">
        <Image
          src={safari.heroImage}
          alt={safari.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <Container>
            <div className="pb-12 md:pb-16 max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="overline text-gold-400">{safari.country}</span>
                <span className="h-px w-8 bg-gold-400/50" />
                <span className="text-caption text-white/50">{safari.duration}</span>
              </div>
              <h1 className="text-display-lg font-display font-bold text-white mb-4">
                {safari.name}
              </h1>
              <p className="text-body-lg text-white/70 max-w-xl">
                {safari.description}
              </p>
            </div>
          </Container>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-spacing bg-background" aria-labelledby="highlights-heading">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="overline block mb-4">Safari Highlights</span>
              <h2 id="highlights-heading" className="text-display-sm font-display font-semibold text-foreground mb-6">
                What Awaits You
              </h2>
              <div className="flex flex-col gap-4">
                {safari.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <span className="text-body text-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src={safari.gallery[0] || safari.heroImage}
                alt={`${safari.name} safari experience`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Itinerary */}
      <section className="section-spacing bg-sand-50" aria-labelledby="itinerary-heading">
        <Container size="lg">
          <span className="overline block mb-4">Day by Day</span>
          <h2 id="itinerary-heading" className="text-display-sm font-display font-semibold text-foreground mb-12">
            Your Itinerary
          </h2>
          <ItineraryTimeline itinerary={safari.itinerary} />
        </Container>
      </section>

      {/* CTA */}
      <section className="section-spacing bg-forest-900" aria-labelledby="plan-heading">
        <Container>
          <div className="flex flex-col items-center text-center gap-6">
            <h2 id="plan-heading" className="text-display-sm font-display font-semibold text-white">
              Ready for This Adventure?
            </h2>
            <p className="text-body-lg text-white/60 max-w-lg">
              Let us plan every detail of your {safari.name}. Get in touch to discuss
              dates, availability and pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <a
                href={safariWhatsAppLink(safari.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gold-600 text-forest-950 font-semibold text-body-lg rounded-full hover:bg-gold-500 transition-all duration-normal shadow-lg hover:shadow-xl group"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Plan This Safari
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-medium rounded-full hover:bg-white/10 transition-all duration-normal"
              >
                Contact Us
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
