"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";

interface FullScreenImageProps {
  src: string;
  alt: string;
  quote: string;
  quotePosition?: "left" | "center" | "right";
}

export function FullScreenImage({
  src,
  alt,
  quote,
  quotePosition = "center",
}: FullScreenImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.6, 1, 1, 0.6]);

  const textAlign =
    quotePosition === "left"
      ? "text-left items-start"
      : quotePosition === "right"
        ? "text-right items-end"
        : "text-center items-center";

  return (
    <section
      ref={ref}
      className="relative h-[80svh] md:h-[100svh] overflow-hidden"
      aria-label={alt}
    >
      <motion.div className="absolute inset-0" style={{ y, opacity }}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 bg-charcoal-950/40" />

      <div
        className={`relative z-10 h-full flex flex-col justify-end px-8 md:px-16 lg:px-24 pb-16 md:pb-24 ${textAlign}`}
      >
        <p className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl">
          {quote}
        </p>
      </div>
    </section>
  );
}
