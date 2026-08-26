"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { Container } from "@/components/ui/Container";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

const countries = [
  { name: "Uganda", delay: 0.5 },
  { name: "Kenya", delay: 0.65 },
  { name: "Tanzania", delay: 0.8 },
  { name: "Rwanda", delay: 0.95 },
];

export function EastAfricaReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 bg-forest-900 overflow-hidden"
      aria-label="East Africa reveal"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-800/30 to-forest-900"
        style={{ y: bgY }}
      />

      {/* Animated grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent"
            style={{ top: `${20 + i * 15}%`, left: 0, right: 0 }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 0.5 } : {}}
            transition={{ duration: 1.5, delay: i * 0.15, ease: easeOut }}
          />
        ))}
      </div>

      <Container>
        <div className="relative z-10 flex flex-col items-center text-center gap-8">
          <motion.span
            className="overline"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            East Africa
          </motion.span>

          <motion.h2
            className="heading-display text-white max-w-4xl"
            initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.15 }}
          >
            This is where your
            <br />
            adventure begins.
          </motion.h2>

          {/* Animated country names */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-4">
            {countries.map((country) => (
              <motion.span
                key={country.name}
                className="text-body-lg md:text-xl font-display font-semibold text-white/80"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  ease: easeOut,
                  delay: country.delay,
                }}
              >
                {country.name}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="text-body-lg text-white/60 max-w-lg mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut, delay: 1.2 }}
          >
            Four extraordinary destinations, one unforgettable journey.
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
