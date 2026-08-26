import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Design System Preview — Phase 01 */}
      <section className="section-spacing">
        <Container>
          <div className="flex flex-col gap-16">
            {/* Color Palette */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="overline">Color System</span>
                <h2 className="heading-display text-foreground">
                  Adventure Safaris Palette
                </h2>
                <p className="body-lead max-w-2xl">
                  A sophisticated natural palette inspired by East African
                  landscapes — deep forest greens, savanna golds, warm earth
                  tones, and refined neutrals.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <span className="body-small font-medium text-muted uppercase tracking-wider">
                    Forest Greens
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { color: "bg-forest-950", label: "950" },
                      { color: "bg-forest-800", label: "800" },
                      { color: "bg-forest-700", label: "700" },
                      { color: "bg-forest-600", label: "600" },
                      { color: "bg-forest-500", label: "500" },
                      { color: "bg-forest-400", label: "400" },
                      { color: "bg-forest-200", label: "200" },
                      { color: "bg-forest-100", label: "100" },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col gap-1">
                        <div
                          className={`${item.color} w-16 h-16 rounded-lg shadow-sm`}
                        />
                        <span className="text-caption text-muted text-center">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="body-small font-medium text-muted uppercase tracking-wider">
                    Savanna Gold
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { color: "bg-gold-800", label: "800" },
                      { color: "bg-gold-600", label: "600" },
                      { color: "bg-gold-400", label: "400" },
                      { color: "bg-gold-200", label: "200" },
                      { color: "bg-gold-100", label: "100" },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col gap-1">
                        <div
                          className={`${item.color} w-16 h-16 rounded-lg shadow-sm`}
                        />
                        <span className="text-caption text-muted text-center">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="body-small font-medium text-muted uppercase tracking-wider">
                    Earth Tones
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { color: "bg-earth-700", label: "700" },
                      { color: "bg-earth-500", label: "500" },
                      { color: "bg-earth-300", label: "300" },
                      { color: "bg-earth-100", label: "100" },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col gap-1">
                        <div
                          className={`${item.color} w-16 h-16 rounded-lg shadow-sm`}
                        />
                        <span className="text-caption text-muted text-center">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="body-small font-medium text-muted uppercase tracking-wider">
                    Sand & Neutrals
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { color: "bg-sand-800", label: "800" },
                      { color: "bg-sand-500", label: "500" },
                      { color: "bg-sand-300", label: "300" },
                      { color: "bg-sand-100", label: "100" },
                      { color: "bg-sand-50", label: "50" },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col gap-1">
                        <div
                          className={`${item.color} w-16 h-16 rounded-lg shadow-sm border border-border`}
                        />
                        <span className="text-caption text-muted text-center">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="overline">Typography</span>
                <h2 className="heading-display text-foreground">
                  Editorial Type System
                </h2>
                <p className="body-lead max-w-2xl">
                  Cinematic display headings paired with highly readable body
                  text. Strong hierarchy with generous spacing.
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="body-small text-muted">Hero</span>
                  <h1 className="heading-hero text-foreground">
                    ADVENTURE
                  </h1>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="body-small text-muted">Display</span>
                  <h2 className="heading-display text-foreground">
                    Discover East Africa
                  </h2>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="body-small text-muted">Section</span>
                  <h3 className="heading-section text-foreground">
                    Safari Experiences
                  </h3>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="body-small text-muted">Overline</span>
                  <span className="overline">Explore the Wild</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="body-small text-muted">Body Lead</span>
                  <p className="body-lead max-w-xl">
                    East Africa offers some of the most extraordinary wildlife
                    encounters on Earth — from mountain gorilla trekking to the
                    Great Migration.
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="body-small text-muted">Body</span>
                  <p className="text-body max-w-xl">
                    Our premium safari experiences are crafted with expert
                    guides, luxury accommodations, and a deep commitment to
                    conservation and local communities.
                  </p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="overline">Components</span>
                <h2 className="heading-display text-foreground">
                  Button System
                </h2>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <span className="body-small text-muted">Variants</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="accent">Accent</Button>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="body-small text-muted">Sizes</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Preview */}
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <span className="overline">Imagery</span>
                <h2 className="heading-display text-foreground">
                  Safari Photography
                </h2>
                <p className="body-lead max-w-2xl">
                  Large editorial images that feel like photography rather than
                  decorative backgrounds.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    src: "/images/safari-hero.jpg",
                    alt: "Safari landscape",
                    label: "Savanna",
                  },
                  {
                    src: "/images/safari-gorilla.jpg",
                    alt: "Mountain gorilla",
                    label: "Gorilla Trekking",
                  },
                  {
                    src: "/images/safari-wildlife-01.jpg",
                    alt: "Wildlife",
                    label: "Big Five",
                  },
                ].map((img) => (
                  <div
                    key={img.label}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl group"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-slow group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 text-white font-display text-heading font-semibold">
                      {img.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
