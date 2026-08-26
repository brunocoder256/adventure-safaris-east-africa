"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { MobileMenu } from "./MobileMenu";
import { navigation } from "@/config/data";

export function Navbar() {
  const scrolled = useScrollPosition(50);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useBodyScrollLock(menuOpen);

  useEffect(() => {
    if (menuOpen) {
      const timer = setTimeout(() => closeButtonRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-[300]
          transition-all duration-normal ease-default text-white
          ${
            scrolled
              ? "bg-forest-900/95 backdrop-blur-md shadow-lg border-b border-white/5"
              : "bg-transparent"
          }
        `}
        role="banner"
      >
        <nav
          className="container-safari flex items-center justify-between h-16 md:h-20"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="relative z-10 flex-shrink-0"
            aria-label="Adventure Safaris East Africa — Home"
          >
            <Image
              src="/images/logo.png"
              alt="Adventure Safaris East Africa"
              width={140}
              height={40}
              className={`
                h-8 w-auto md:h-10
                transition-all duration-normal
                ${scrolled ? "" : "brightness-0 invert"}
              `}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <DesktopNav
            items={navigation}
            className="hidden lg:flex"
            scrolled={scrolled}
          />

          {/* Mobile Navigation */}
          <MobileNav
            isOpen={menuOpen}
            onOpen={openMenu}
            scrolled={scrolled}
          />
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <MobileMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        items={navigation}
        closeButtonRef={closeButtonRef}
      />

      {/* Spacer to prevent content from hiding behind fixed nav */}
      <div className="h-16 md:h-20" aria-hidden="true" />
    </>
  );
}
