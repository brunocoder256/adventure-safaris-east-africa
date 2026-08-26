"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Container } from "@/components/ui/Container";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

export function AfricaReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 bg-charcoal-950 overflow-hidden"
      aria-label="Africa reveal"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-forest-950/50 to-charcoal-950" />

      <Container>
        <div className="relative z-10 flex flex-col items-center text-center gap-8">
          <motion.span
            className="overline text-gold-400"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            The African Continent
          </motion.span>

          <motion.h2
            className="heading-hero text-white max-w-4xl"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
          >
            AFRICA
          </motion.h2>

          <motion.p
            className="text-body-lg text-white/50 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.35 }}
          >
            Where the wild things are. A land of breathtaking landscapes
            and untamed beauty.
          </motion.p>

          <motion.div
            className="w-px h-16 bg-gradient-to-b from-gold-600 to-transparent mt-4"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.5 }}
            style={{ transformOrigin: "top" }}
          />
        </div>
      </Container>
    </section>
  );
}
