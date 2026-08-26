"use client";

interface MobileNavProps {
  isOpen: boolean;
  onOpen: () => void;
  scrolled: boolean;
}

export function MobileNav({ isOpen, onOpen, scrolled }: MobileNavProps) {
  return (
    <button
      onClick={onOpen}
      className={`
        relative z-10 flex items-center justify-center
        w-11 h-11
        transition-colors duration-fast rounded-full
        lg:hidden
        ${
          scrolled
            ? "text-white hover:bg-white/10"
            : "text-white hover:bg-white/10"
        }
      `}
      aria-label="Open navigation menu"
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="text-white"
      >
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  );
}
