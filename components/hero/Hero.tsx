"use client";

import { motion } from "motion/react";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};

const titleLineVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.3 + i * 0.12,
      duration: 0.7,
      ease: easeOut,
    },
  }),
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.8, duration: 0.6, ease: easeOut },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 1.0, duration: 0.5, ease: easeOut },
  },
};

const scrollVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delay: 1.4, duration: 0.5, ease: easeOut },
  },
};

export function Hero() {
  return (
    <motion.div
      className="relative z-10 flex flex-col justify-center min-h-[100svh] px-6 md:px-12 lg:px-16 xl:px-24"
      variants={heroVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-3xl">
        {/* Overline */}
        <motion.span
          className="overline block mb-4 md:mb-6"
          custom={0}
          variants={titleLineVariants}
          initial="hidden"
          animate="visible"
        >
          East African Safari Experiences
        </motion.span>

        {/* Title */}
        <h1 className="mb-6 md:mb-8">
          <motion.span
            className="block heading-hero text-white"
            custom={1}
            variants={titleLineVariants}
            initial="hidden"
            animate="visible"
          >
            ADVENTURE
          </motion.span>
          <motion.span
            className="block heading-hero text-white"
            custom={2}
            variants={titleLineVariants}
            initial="hidden"
            animate="visible"
          >
            SAFARIS
          </motion.span>
          <motion.span
            className="block text-hero font-display font-semibold tracking-display text-gold-400"
            custom={3}
            variants={titleLineVariants}
            initial="hidden"
            animate="visible"
          >
            EAST AFRICA
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          className="text-body-lg md:text-xl text-white/70 max-w-lg mb-8 md:mb-10 leading-relaxed"
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
        >
          Discover the wild heart of East Africa.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          variants={ctaVariants}
          initial="hidden"
          animate="visible"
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
              className="transition-transform duration-fast group-hover:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>

          <a
            href="#destinations"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-medium rounded-full hover:bg-white/10 transition-all duration-normal backdrop-blur-sm"
          >
            Explore East Africa
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        variants={scrollVariants}
        initial="hidden"
        animate="visible"
      >
        <span className="text-white/40 text-caption font-medium uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-1.5"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1 h-1.5 bg-white/60 rounded-full"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
