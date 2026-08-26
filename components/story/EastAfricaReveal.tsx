"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Container } from "@/components/ui/Container";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

export function EastAfricaReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 bg-forest-900 overflow-hidden"
      aria-label="East Africa reveal"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-800/30 to-forest-900" />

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
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
          >
            This is where your
            <br />
            adventure begins.
          </motion.h2>

          <motion.p
            className="text-body-lg text-white/60 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.35 }}
          >
            Uganda. Kenya. Tanzania. Rwanda. Four extraordinary
            destinations, one unforgettable journey.
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
