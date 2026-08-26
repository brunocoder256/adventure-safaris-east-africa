"use client";

import Link from "next/link";
import { NavCTA } from "./NavCTA";
import type { NavigationItem } from "@/types";

interface DesktopNavProps {
  items: NavigationItem[];
  className?: string;
  scrolled: boolean;
}

export function DesktopNav({ items, className = "", scrolled }: DesktopNavProps) {
  return (
    <div className={`items-center gap-1 ${className}`}>
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`
            relative px-4 py-2 text-body-sm font-medium
            transition-colors duration-fast
            rounded-full
            ${
              scrolled
                ? "text-white/80 hover:text-white hover:bg-white/10"
                : "text-white/80 hover:text-white hover:bg-white/10"
            }
          `}
        >
          {item.label}
        </Link>
      ))}
      <div className="ml-3">
        <NavCTA scrolled={scrolled} />
      </div>
    </div>
  );
}
