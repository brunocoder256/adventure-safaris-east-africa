import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { contact } from "@/config/contact";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Adventure Safaris East Africa. Plan your dream safari via WhatsApp, phone or email.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero */}
      <section className="relative bg-charcoal-950 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/images/safari-landscape-01.jpg)" }}
          />
          <div className="absolute inset-0 bg-charcoal-950/80" />
        </div>
        <Container>
          <div className="relative z-10 max-w-2xl">
            <span className="overline text-gold-400 block mb-4">Get In Touch</span>
            <h1 className="text-display-lg font-display font-bold text-white mb-4">
              Let&apos;s Plan Your Adventure
            </h1>
            <p className="text-body-lg text-white/60">
              Whether you have a specific safari in mind or need help choosing,
              we&apos;re here to create your perfect East African experience.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Methods */}
      <section className="section-spacing bg-background" aria-labelledby="methods-heading">
        <Container>
          <h2 id="methods-heading" className="sr-only">Contact Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* WhatsApp */}
            <div className="flex flex-col gap-4 p-8 bg-sand-50 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h3 className="text-heading font-display font-semibold text-foreground">WhatsApp</h3>
              <p className="text-body-sm text-muted">
                The fastest way to reach us. Get instant responses about availability, pricing and planning.
              </p>
              <a
                href={generalWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-body font-semibold text-forest-800 hover:text-forest-600 transition-colors mt-auto"
              >
                Start Conversation
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-4 p-8 bg-sand-50 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-forest-100 text-forest-800 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3 className="text-heading font-display font-semibold text-foreground">Phone</h3>
              <p className="text-body-sm text-muted">
                Speak directly with our safari specialists. Available Monday to Saturday, 8am - 6pm EAT.
              </p>
              <a
                href={`tel:${contact.phone}`}
                className="inline-flex items-center gap-2 text-body font-semibold text-forest-800 hover:text-forest-600 transition-colors mt-auto"
              >
                {contact.phone}
              </a>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-4 p-8 bg-sand-50 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <h3 className="text-heading font-display font-semibold text-foreground">Email</h3>
              <p className="text-body-sm text-muted">
                Send us detailed inquiries about custom itineraries, group bookings or special requirements.
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-body font-semibold text-forest-800 hover:text-forest-600 transition-colors mt-auto"
              >
                {contact.email}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Location */}
      <section className="section-spacing bg-sand-50" aria-labelledby="location-heading">
        <Container>
          <div className="max-w-2xl">
            <span className="overline block mb-4">Our Base</span>
            <h2 id="location-heading" className="text-display-sm font-display font-semibold text-foreground mb-4">
              Kampala, Uganda
            </h2>
            <p className="text-body text-muted">
              Our team is based in Kampala, the heart of East Africa. From here we design
              and operate safaris across Uganda, Kenya, Tanzania and Rwanda. Every itinerary
              is crafted locally with deep knowledge of the region.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
