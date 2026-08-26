import type {
  Destination,
  SafariExperience,
  SafariPackage,
  NavigationItem,
} from "@/types";

export const destinations: Destination[] = [
  {
    id: "uganda",
    name: "Uganda",
    country: "Uganda",
    slug: "uganda",
    description:
      "The Pearl of Africa — home to mountain gorillas, lush rainforests, and the source of the Nile.",
    heroImage: "/images/safari-destination-01.jpg",
    coordinates: { lat: 1.3733, lng: 32.2903 },
    highlights: [
      "Bwindi Impenetrable Forest",
      "Queen Elizabeth National Park",
      "Murchison Falls",
      "Jinja — Source of the Nile",
    ],
    safariExperiences: ["gorilla-trekking", "wildlife", "bird-watching"],
    wildlife: ["Mountain Gorillas", "Chimpanzees", "Elephants", "Lions"],
    activities: ["Gorilla Trekking", "Chimpanzee Tracking", "Boat Safaris"],
    duration: "5-10 days",
    ctaLabel: "Explore Uganda",
  },
  {
    id: "kenya",
    name: "Kenya",
    country: "Kenya",
    slug: "kenya",
    description:
      "The classic safari destination — vast savannas, the Great Migration, and iconic wildlife.",
    heroImage: "/images/safari-destination-02.jpg",
    coordinates: { lat: -0.0236, lng: 37.9062 },
    highlights: [
      "Masai Mara National Reserve",
      "Amboseli National Park",
      "Tsavo East & West",
      "Mount Kenya",
    ],
    safariExperiences: ["big-five", "great-migration", "wildlife"],
    wildlife: ["Lions", "Elephants", "Rhinos", "Leopards", "Buffalo"],
    activities: [
      "Game Drives",
      "Hot Air Balloon Safaris",
      "Cultural Visits",
    ],
    duration: "5-14 days",
    ctaLabel: "Explore Kenya",
  },
  {
    id: "tanzania",
    name: "Tanzania",
    country: "Tanzania",
    slug: "tanzania",
    description:
      "Home to the Serengeti, Ngorongoro Crater, and the tallest peak in Africa.",
    heroImage: "/images/safari-landscape-01.jpg",
    coordinates: { lat: -6.369, lng: 34.8888 },
    highlights: [
      "Serengeti National Park",
      "Ngorongoro Crater",
      "Mount Kilimanjaro",
      "Zanzibar",
    ],
    safariExperiences: ["big-five", "great-migration", "mountain"],
    wildlife: ["Wildebeest", "Zebras", "Lions", "Elephants", "Giraffes"],
    activities: [
      "Great Migration Safaris",
      "Mountain Climbing",
      "Beach Extensions",
    ],
    duration: "7-14 days",
    ctaLabel: "Explore Tanzania",
  },
  {
    id: "rwanda",
    name: "Rwanda",
    country: "Rwanda",
    slug: "rwanda",
    description:
      "The Land of a Thousand Hills — intimate gorilla encounters and stunning volcanic landscapes.",
    heroImage: "/images/safari-gorilla.jpg",
    coordinates: { lat: -1.9403, lng: 29.8739 },
    highlights: [
      "Volcanoes National Park",
      "Nyungwe Forest",
      "Akagera National Park",
      "Lake Kivu",
    ],
    safariExperiences: ["gorilla-trekking", "cultural", "bird-watching"],
    wildlife: ["Mountain Gorillas", "Golden Monkeys", "Elephants"],
    activities: [
      "Gorilla Trekking",
      "Golden Monkey Tracking",
      "Cultural Experiences",
    ],
    duration: "4-8 days",
    ctaLabel: "Explore Rwanda",
  },
];

export const experiences: SafariExperience[] = [
  {
    id: "gorilla-trekking",
    name: "Gorilla Trekking",
    slug: "gorilla-trekking",
    category: "gorilla-trekking",
    description:
      "Face-to-face encounters with mountain gorillas in their natural habitat — a life-changing wildlife experience.",
    image: "/images/safari-gorilla.jpg",
    destinations: ["uganda", "rwanda"],
    duration: "1-3 days",
    difficulty: "moderate",
    highlights: [
      "Intimate gorilla family encounters",
      "Expert gorilla trackers",
      "Rainforest immersion",
      "Conservation contribution",
    ],
  },
  {
    id: "big-five",
    name: "Big Five Safaris",
    slug: "big-five",
    category: "big-five",
    description:
      "Track lions, leopards, elephants, rhinos, and buffalo across East Africa's most iconic landscapes.",
    image: "/images/safari-wildlife-01.jpg",
    destinations: ["kenya", "tanzania"],
    duration: "5-10 days",
    difficulty: "easy",
    highlights: [
      "Big Five sightings",
      "Expert safari guides",
      "Diverse ecosystems",
      "Photography opportunities",
    ],
  },
  {
    id: "great-migration",
    name: "The Great Migration",
    slug: "great-migration",
    category: "great-migration",
    description:
      "Witness millions of wildebeest and zebras crossing the Serengeti-Mara ecosystem in the world's greatest wildlife spectacle.",
    image: "/images/safari-landscape-02.jpg",
    destinations: ["kenya", "tanzania"],
    duration: "7-14 days",
    difficulty: "easy",
    highlights: [
      "River crossings",
      "Calving season",
      "Predator-prey dynamics",
      "Balloon safaris",
    ],
  },
  {
    id: "wildlife-safaris",
    name: "Wildlife Safaris",
    slug: "wildlife-safaris",
    category: "wildlife",
    description:
      "Diverse wildlife encounters across East Africa's national parks and reserves.",
    image: "/images/safari-wildlife-02.jpg",
    destinations: ["uganda", "kenya", "tanzania", "rwanda"],
    duration: "5-10 days",
    difficulty: "easy",
    highlights: [
      "Diverse ecosystems",
      "Bird watching",
      "Night game drives",
      "Walking safaris",
    ],
  },
  {
    id: "mountain-adventures",
    name: "Mountain Adventures",
    slug: "mountain-adventures",
    category: "mountain",
    description:
      "Conquer Africa's highest peaks, from Kilimanjaro's summit to the Rwenzori Mountains.",
    image: "/images/safari-mountain.jpg",
    destinations: ["tanzania", "uganda"],
    duration: "7-10 days",
    difficulty: "challenging",
    highlights: [
      "Kilimanjaro summit",
      "Rwenzori glaciers",
      "Alpine meadows",
      "Expert mountaineering guides",
    ],
  },
  {
    id: "cultural-experiences",
    name: "Cultural Experiences",
    slug: "cultural-experiences",
    category: "cultural",
    description:
      "Immerse yourself in the rich cultures and traditions of East African communities.",
    image: "/images/safari-experience-01.jpg",
    destinations: ["uganda", "kenya", "rwanda"],
    duration: "1-3 days",
    difficulty: "easy",
    highlights: [
      "Maasai village visits",
      "Batwa cultural encounters",
      "Local market tours",
      "Traditional performances",
    ],
  },
];

export const packages: SafariPackage[] = [
  {
    id: "uganda-gorilla-trek",
    name: "Uganda Gorilla Trekking Safari",
    slug: "uganda-gorilla-trekking",
    destination: "Uganda",
    description:
      "A premium gorilla trekking experience in Bwindi Impenetrable Forest with luxury lodge accommodations.",
    image: "/images/safari-gorilla.jpg",
    duration: "7 days",
    experiences: ["gorilla-trekking", "wildlife"],
    tags: ["Gorilla Trekking", "Luxury", "Rainforest"],
    featured: true,
  },
  {
    id: "kenya-big-five",
    name: "Kenya Big Five Safari",
    slug: "kenya-big-five",
    destination: "Kenya",
    description:
      "Track the Big Five across the Masai Mara and Amboseli with stunning Mount Kilimanjaro views.",
    image: "/images/safari-wildlife-01.jpg",
    duration: "10 days",
    experiences: ["big-five", "wildlife"],
    tags: ["Big Five", "Savanna", "Photography"],
    featured: true,
  },
  {
    id: "tanzania-migration",
    name: "Tanzania Great Migration Safari",
    slug: "tanzania-great-migration",
    destination: "Tanzania",
    description:
      "Witness the Great Migration and explore the Serengeti and Ngorongoro Crater.",
    image: "/images/safari-landscape-01.jpg",
    duration: "12 days",
    experiences: ["great-migration", "big-five"],
    tags: ["Great Migration", "Serengeti", "Iconic"],
    featured: true,
  },
  {
    id: "rwanda-gorilla-encounter",
    name: "Rwanda Gorilla Encounter",
    slug: "rwanda-gorilla-encounter",
    destination: "Rwanda",
    description:
      "An intimate gorilla trekking experience in Volcanoes National Park with cultural immersion.",
    image: "/images/safari-gorilla.jpg",
    duration: "5 days",
    experiences: ["gorilla-trekking", "cultural"],
    tags: ["Gorilla Trekking", "Cultural", "Exclusive"],
    featured: false,
  },
];

export const navigation: NavigationItem[] = [
  { label: "Destinations", href: "#destinations" },
  { label: "Safaris", href: "#safaris" },
  { label: "Experiences", href: "#experiences" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
