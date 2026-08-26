"use client";

interface NavCTAProps {
  scrolled: boolean;
}

export function NavCTA({ scrolled }: NavCTAProps) {
  return (
    <a
      href="#plan-your-safari"
      className={`
        inline-flex items-center gap-2
        px-5 py-2.5
        text-body-sm font-semibold
        rounded-full
        transition-all duration-normal ease-default
        ${
          scrolled
            ? "bg-gold-600 text-forest-950 hover:bg-gold-500 shadow-sm hover:shadow-md"
            : "bg-white/15 text-white border border-white/25 hover:bg-white/25 backdrop-blur-sm"
        }
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
      `}
    >
      Plan Your Safari
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-fast group-hover:translate-x-0.5"
      >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </a>
  );
}
