"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { destinations, experiences, packages } from "@/config/data";
import { destinationWhatsAppLink } from "@/lib/whatsapp";

export function DestinationDetail({ slug }: { slug: string }) {
  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <Container>
        <div className="section-spacing text-center">
          <h1 className="heading-display text-foreground">Destination not found</h1>
          <Link href="/#destinations" className="text-body text-forest-800 hover:underline mt-4 block">
            View all destinations
          </Link>
        </div>
      </Container>
    );
  }

  const destinationExperiences = experiences.filter((e) =>
    e.destinations.includes(destination.id)
  );
  const destinationSafaris = packages.filter((p) =>
    p.destination.toLowerCase() === destination.name.toLowerCase()
  );

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[60svh] md:h-[70svh] overflow-hidden">
        <Image
          src={destination.heroImage}
          alt={destination.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <Container>
            <div className="pb-12 md:pb-16 max-w-3xl">
              <span className="overline text-gold-400 block mb-4">Destination</span>
              <h1 className="text-display-xl font-display font-bold text-white mb-4 uppercase tracking-wide">
                {destination.name}
              </h1>
              <p className="text-body-lg text-white/70 max-w-xl">
                {destination.description}
              </p>
            </div>
          </Container>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-spacing bg-background" aria-labelledby="dest-highlights">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="overline block mb-4">Discover</span>
              <h2 id="dest-highlights" className="text-display-sm font-display font-semibold text-foreground mb-6">
                {destination.name} Highlights
              </h2>
              <div className="flex flex-col gap-4">
                {destination.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                    <span className="text-body text-foreground">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 relative aspect-[16/9] rounded-xl overflow-hidden">
                <Image
                  src={destination.heroImage}
                  alt={`${destination.name} landscape`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src={destinationExperiences[0]?.image || "/images/safari-wildlife-01.jpg"}
                  alt={`${destination.name} wildlife`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src={destinationExperiences[1]?.image || "/images/safari-landscape-02.jpg"}
                  alt={`${destination.name} experience`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Wildlife & Activities */}
      <section className="section-spacing bg-sand-50" aria-labelledby="wildlife-heading">
        <Container>
          <span className="overline block mb-4">Wildlife & Activities</span>
          <h2 id="wildlife-heading" className="text-display-sm font-display font-semibold text-foreground mb-8">
            What to Expect
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-heading font-display font-semibold text-foreground mb-4">Wildlife</h3>
              <div className="flex flex-wrap gap-2">
                {destination.wildlife.map((w) => (
                  <span key={w} className="px-3 py-1.5 text-caption font-medium bg-white text-forest-800 rounded-full border border-sand-200">
                    {w}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-heading font-display font-semibold text-foreground mb-4">Activities</h3>
              <div className="flex flex-wrap gap-2">
                {destination.activities.map((a) => (
                  <span key={a} className="px-3 py-1.5 text-caption font-medium bg-white text-forest-800 rounded-full border border-sand-200">
                    {a}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-heading font-display font-semibold text-foreground mb-4">Duration</h3>
              <p className="text-body-lg text-muted">{destination.duration}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Safaris */}
      {destinationSafaris.length > 0 && (
        <section className="section-spacing bg-background" aria-labelledby="dest-safaris">
          <Container>
            <span className="overline block mb-4">Safari Packages</span>
            <h2 id="dest-safaris" className="text-display-sm font-display font-semibold text-foreground mb-8">
              Safaris in {destination.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {destinationSafaris.map((safari) => (
                <Link
                  key={safari.id}
                  href={`/safaris/${safari.slug}`}
                  className="group relative aspect-[16/9] rounded-xl overflow-hidden"
                >
                  <Image
                    src={safari.heroImage}
                    alt={safari.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-6">
                    <div>
                      <span className="text-caption text-white/60 block mb-1">{safari.duration}</span>
                      <h3 className="text-heading font-display font-semibold text-white">{safari.name}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="section-spacing bg-forest-900" aria-labelledby="dest-cta">
        <Container>
          <div className="flex flex-col items-center text-center gap-6">
            <h2 id="dest-cta" className="text-display-sm font-display font-semibold text-white">
              Ready to Explore {destination.name}?
            </h2>
            <p className="text-body-lg text-white/60 max-w-lg">
              Let us create your perfect {destination.name} safari experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <a
                href={destinationWhatsAppLink(destination.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gold-600 text-forest-950 font-semibold text-body-lg rounded-full hover:bg-gold-500 transition-all duration-normal shadow-lg hover:shadow-xl group"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Plan Your {destination.name} Safari
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-medium rounded-full hover:bg-white/10 transition-all duration-normal"
              >
                Contact Us
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
