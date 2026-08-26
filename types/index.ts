export interface Destination {
  id: string;
  name: string;
  country: string;
  slug: string;
  description: string;
  heroImage: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  highlights: string[];
  safariExperiences: string[];
  wildlife: string[];
  activities: string[];
  duration: string;
  ctaLabel: string;
}

export interface SafariExperience {
  id: string;
  name: string;
  slug: string;
  category: ExperienceCategory;
  description: string;
  image: string;
  destinations: string[];
  duration: string;
  difficulty: "easy" | "moderate" | "challenging";
  highlights: string[];
}

export type ExperienceCategory =
  | "gorilla-trekking"
  | "big-five"
  | "wildlife"
  | "great-migration"
  | "mountain"
  | "cultural"
  | "bird-watching"
  | "nature";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  highlights: string[];
}

export interface SafariPackage {
  id: string;
  name: string;
  slug: string;
  destination: string;
  country: string;
  description: string;
  heroImage: string;
  gallery: string[];
  duration: string;
  price?: number;
  currency?: string;
  experiences: string[];
  tags: string[];
  featured: boolean;
  highlights: string[];
  itinerary: ItineraryDay[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar?: string;
  content: string;
  rating: number;
  safari: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}

export interface ContactInfo {
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
}
