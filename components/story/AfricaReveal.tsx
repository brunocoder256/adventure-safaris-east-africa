"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { Container } from "@/components/ui/Container";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

function FloatingParticle({ delay, x, size }: { delay: number; x: string; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-gold-400/30"
      style={{ left: x, width: size, height: size }}
      initial={{ opacity: 0, y: 100 }}
      animate={{
        opacity: [0, 0.6, 0],
        y: [-20, -120],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );
}

export function AfricaReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.05]);

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 bg-charcoal-950 overflow-hidden"
      aria-label="Africa reveal"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-forest-950/50 to-charcoal-950"
        style={{ y: bgY }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingParticle delay={0} x="10%" size={4} />
        <FloatingParticle delay={0.8} x="25%" size={3} />
        <FloatingParticle delay={1.6} x="45%" size={5} />
        <FloatingParticle delay={2.4} x="65%" size={3} />
        <FloatingParticle delay={3.2} x="80%" size={4} />
        <FloatingParticle delay={0.4} x="90%" size={3} />
      </div>

      <Container>
        <div className="relative z-10 flex flex-col items-center text-center gap-8">
          <motion.span
            className="overline text-gold-400"
            initial={{ opacity: 0, y: 20, letterSpacing: "0.3em" }}
            animate={isInView ? { opacity: 1, y: 0, letterSpacing: "0.2em" } : {}}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            The African Continent
          </motion.span>

          <motion.h2
            className="heading-hero text-white max-w-4xl"
            style={{ scale: textScale }}
            initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: easeOut, delay: 0.15 }}
          >
            AFRICA
          </motion.h2>

          <motion.p
            className="text-body-lg text-white/60 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: easeOut, delay: 0.4 }}
          >
            Where the wild things are. A land of breathtaking landscapes
            and untamed beauty.
          </motion.p>

          <motion.div
            className="w-px h-20 bg-gradient-to-b from-gold-500 to-transparent mt-4"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={isInView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ duration: 1, ease: easeOut, delay: 0.6 }}
            style={{ transformOrigin: "top" }}
          />
        </div>
      </Container>
    </section>
  );
}
