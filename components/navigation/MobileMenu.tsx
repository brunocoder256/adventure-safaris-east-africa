"use client";

import { type RefObject } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import type { NavigationItem } from "@/types";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavigationItem[];
  closeButtonRef: RefObject<HTMLButtonElement | null>;
}

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];
const easeIn: [number, number, 0.2, 1] = [0.4, 0, 0.2, 1];

const menuVariants = {
  closed: {
    opacity: 0,
    transition: { duration: 0.25, ease: easeIn },
  },
  open: {
    opacity: 1,
    transition: { duration: 0.3, ease: easeOut },
  },
};

const panelVariants = {
  closed: {
    x: "100%",
    transition: { duration: 0.35, ease: easeIn },
  },
  open: {
    x: 0,
    transition: { duration: 0.4, ease: easeOut },
  },
};

const linkVariants = {
  closed: { opacity: 0, x: 30 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.06, duration: 0.35, ease: easeOut },
  }),
  exit: { opacity: 0, x: 20, transition: { duration: 0.15 } },
};

const ctaVariants = {
  closed: { opacity: 0, y: 20 },
  open: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.45, duration: 0.4, ease: easeOut },
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.15 } },
};

export function MobileMenu({
  isOpen,
  onClose,
  items,
  closeButtonRef,
}: MobileMenuProps) {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[400] bg-charcoal-950/60 backdrop-blur-sm lg:hidden"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <motion.div
            id="mobile-menu"
            className="fixed inset-y-0 right-0 z-[500] w-full max-w-sm bg-forest-900 lg:hidden overflow-y-auto"
            variants={panelVariants}
            initial="closed"
            animate="open"
            exit="closed"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex flex-col min-h-full px-8 py-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-12">
                <span className="text-white/50 text-caption font-medium uppercase tracking-widest">
                  Menu
                </span>
                <button
                  ref={closeButtonRef}
                  onClick={onClose}
                  className="flex items-center justify-center w-11 h-11 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors duration-fast"
                  aria-label="Close navigation menu"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-1 flex-1" aria-label="Mobile navigation">
                {items.map((item, i) => (
                  <motion.div
                    key={item.label}
                    variants={linkVariants}
                    custom={i}
                    initial="closed"
                    animate="open"
                    exit="exit"
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block py-4 text-2xl font-display font-semibold text-white/85 hover:text-white transition-colors duration-fast border-b border-white/8"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* CTA */}
              <motion.div
                variants={ctaVariants}
                initial="closed"
                animate="open"
                exit="exit"
                className="mt-auto pt-8 pb-4"
              >
                <a
                  href="#plan-your-safari"
                  onClick={onClose}
                  className="flex items-center justify-center gap-3 w-full py-4 bg-gold-600 text-forest-950 font-semibold text-body-lg rounded-full hover:bg-gold-500 transition-colors duration-normal shadow-lg"
                >
                  Plan Your Safari
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
