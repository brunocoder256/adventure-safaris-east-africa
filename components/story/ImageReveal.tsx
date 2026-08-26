"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

interface ImageRevealProps {
  src: string;
  alt: string;
  caption?: string;
}

export function ImageReveal({ src, alt, caption }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const clipProgress = useTransform(scrollYProgress, [0.1, 0.4], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1]);

  return (
    <section ref={ref} className="py-16 md:py-24">
      <Container size="wide">
        <motion.div
          className="relative aspect-[16/9] md:aspect-[21/9] rounded-xl overflow-hidden"
          style={{ opacity }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              clipPath: useTransform(
                clipProgress,
                (v) => `inset(0 ${100 - v}% 0 0)`
              ),
            }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/20 to-transparent" />
        </motion.div>

        {caption && (
          <motion.p
            className="text-body-sm text-muted mt-4 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            {caption}
          </motion.p>
        )}
      </Container>
    </section>
  );
}
