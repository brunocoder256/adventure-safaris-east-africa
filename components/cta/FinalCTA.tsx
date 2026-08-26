"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Container } from "@/components/ui/Container";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

export function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="plan-your-safari"
      ref={ref}
      className="section-spacing bg-forest-900"
      aria-labelledby="cta-heading"
    >
      <Container>
        <div className="flex flex-col items-center text-center gap-8">
          <motion.span
            className="overline text-gold-400"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            Begin Your Journey
          </motion.span>

          <motion.h2
            id="cta-heading"
            className="heading-display text-white max-w-3xl"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.1 }}
          >
            Your next adventure is closer than you think.
          </motion.h2>

          <motion.p
            className="text-body-lg text-white/60 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.25 }}
          >
            Let us help you plan the perfect East African safari experience.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.4 }}
          >
            <a
              href="#plan-your-safari"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gold-600 text-forest-950 font-semibold text-body-lg rounded-full hover:bg-gold-500 transition-all duration-normal shadow-lg hover:shadow-xl group"
            >
              Plan Your Safari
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

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-medium rounded-full hover:bg-white/10 transition-all duration-normal"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
