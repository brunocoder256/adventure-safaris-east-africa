"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];

interface TypewriterTextProps {
  text: string;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
}

export function TypewriterText({
  text,
  className = "",
  tag: Tag = "h2",
  delay = 0,
}: TypewriterTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const words = text.split(" ");

  return (
    <div ref={ref} className={className}>
      <Tag className="flex flex-wrap">
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block mr-[0.3em]"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.4,
              ease: easeOut,
              delay: delay + i * 0.08,
            }}
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    </div>
  );
}
