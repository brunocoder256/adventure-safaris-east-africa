"use client";

import Image from "next/image";

export function EarthFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
        <Image
          src="/images/safari-hero.jpg"
          alt="East African safari landscape — Adventure Safaris East Africa"
          fill
          className="object-cover rounded-full"
          sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
          priority
        />
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-forest-900/40 via-transparent to-gold-600/20" />
      </div>
    </div>
  );
}
