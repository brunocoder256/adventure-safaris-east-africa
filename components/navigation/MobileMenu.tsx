"use client";

import { type RefObject } from "react";
import type React from "react";
import { motion, AnimatePresence, type PanInfo } from "motion/react";
import Link from "next/link";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { contact } from "@/config/contact";
import type { NavigationItem } from "@/types";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavigationItem[];
  closeButtonRef: RefObject<HTMLButtonElement | null>;
}

const easeOut: [number, number, number, number] = [0, 0, 0.2, 1];
const easeIn: [number, number, number, number] = [0.4, 0, 0.2, 1];
const spring: [number, number, number, number] = [0.32, 0.72, 0, 1];

const overlayVariants = {
  closed: { opacity: 0, transition: { duration: 0.25, ease: easeIn } },
  open: { opacity: 1, transition: { duration: 0.3, ease: easeOut } },
};

const sheetVariants = {
  closed: { y: "100%", transition: { duration: 0.35, ease: easeIn } },
  open: { y: 0, transition: { duration: 0.45, ease: spring } },
};

const itemVariants = {
  closed: { opacity: 0, x: -20 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.12 + i * 0.05, duration: 0.35, ease: easeOut },
  }),
  exit: { opacity: 0, x: -15, transition: { duration: 0.12 } },
};

const bottomVariants = {
  closed: { opacity: 0, y: 20 },
  open: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.35, duration: 0.4, ease: easeOut },
  },
  exit: { opacity: 0, y: 10, transition: { duration: 0.12 } },
};

const navIcons: Record<string, React.ReactNode> = {
  Destinations: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Safaris: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7l6 -3 6 3 6 -3v13l-6 3-6-3-6 3z" />
      <path d="M9 4v13" />
      <path d="M15 7v13" />
    </svg>
  ),
  Experiences: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Contact: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
};

function handleDragEnd(
  _: MouseEvent | TouchEvent | PointerEvent,
  info: PanInfo,
  onClose: () => void
) {
  if (info.offset.y > 100) onClose();
}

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
            className="fixed inset-0 z-[400] bg-black/50 backdrop-blur-sm lg:hidden"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Bottom Sheet */}
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 z-[500] lg:hidden max-h-[92vh] rounded-t-3xl bg-charcoal-950 text-white overflow-hidden"
            variants={sheetVariants}
            initial="closed"
            animate="open"
            exit="closed"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.1}
            onDragEnd={(e, info) => handleDragEnd(e, info, onClose)}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex flex-col px-6 pt-3 pb-8">
              {/* Drag Handle */}
              <div className="flex justify-center mb-4">
                <div className="w-10 h-1 rounded-full bg-white/20" />
              </div>

              {/* Close Button */}
              <div className="flex justify-end mb-2">
                <button
                  ref={closeButtonRef}
                  onClick={onClose}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-white/8 text-white/60 hover:text-white hover:bg-white/15 transition-colors duration-fast"
                  aria-label="Close navigation menu"
                >
                  <svg
                    width="18"
                    height="18"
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

              {/* Navigation Items */}
              <nav className="flex flex-col gap-1 mt-2" aria-label="Mobile navigation">
                {items.map((item, i) => (
                  <motion.div
                    key={item.label}
                    variants={itemVariants}
                    custom={i}
                    initial="closed"
                    animate="open"
                    exit="exit"
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center gap-4 py-4 px-4 rounded-2xl text-white/90 hover:text-white hover:bg-white/8 transition-all duration-fast group"
                    >
                      <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/6 text-white/50 group-hover:text-gold-400 group-hover:bg-gold-400/10 transition-all duration-fast">
                        {navIcons[item.label] || navIcons.Contact}
                      </span>
                      <span className="text-xl font-display font-semibold tracking-wide">
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Divider */}
              <div className="h-px bg-white/8 my-4" />

              {/* Bottom Quick Actions */}
              <motion.div
                variants={bottomVariants}
                initial="closed"
                animate="open"
                exit="exit"
                className="flex flex-col gap-3"
              >
                {/* WhatsApp */}
                <a
                  href={generalWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 py-4 px-4 rounded-2xl bg-emerald-600/15 text-emerald-400 hover:bg-emerald-600/25 transition-all duration-fast"
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-500/20">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </span>
                  <span className="text-base font-semibold">Chat on WhatsApp</span>
                </a>

                {/* Social Links Row */}
                <div className="flex gap-3">
                  <a
                    href={contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all duration-fast"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                    </svg>
                    <span className="text-sm font-medium">Instagram</span>
                  </a>
                  <a
                    href={contact.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all duration-fast"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span className="text-sm font-medium">Facebook</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
