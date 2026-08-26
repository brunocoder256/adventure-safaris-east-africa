import { Container } from "@/components/ui/Container";
import { contact } from "@/config/contact";

const footerLinks = {
  explore: [
    { label: "Destinations", href: "/#destinations" },
    { label: "Safaris", href: "/#safaris" },
    { label: "Experiences", href: "/#experiences" },
    { label: "Contact", href: "/contact" },
  ],
  destinations: [
    { label: "Uganda", href: "/destinations/uganda" },
    { label: "Kenya", href: "/destinations/kenya" },
    { label: "Tanzania", href: "/destinations/tanzania" },
    { label: "Rwanda", href: "/destinations/rwanda" },
    { label: "South Sudan", href: "/destinations/south-sudan" },
    { label: "Western Congo", href: "/destinations/western-congo" },
    { label: "Ethiopia", href: "/destinations/ethiopia" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-charcoal-950 text-white" role="contentinfo">
      <Container>
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-xl font-bold tracking-tight mb-2 text-white">
                ADVENTURE SAFARIS
              </h2>
              <p className="font-display text-sm text-white/50 tracking-widest uppercase mb-6">
                East Africa
              </p>
              <p className="text-body-sm text-white/50 max-w-sm leading-relaxed">
                Premium safari experiences across Uganda, Kenya, Tanzania and Rwanda.
                Creating extraordinary wildlife encounters since 2015.
              </p>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-caption font-semibold text-white/70 uppercase tracking-wider mb-4">
                Explore
              </h3>
              <ul className="flex flex-col gap-3">
                {footerLinks.explore.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-body-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinations */}
            <div>
              <h3 className="text-caption font-semibold text-white/70 uppercase tracking-wider mb-4">
                Destinations
              </h3>
              <ul className="flex flex-col gap-3">
                {footerLinks.destinations.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-body-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Bottom */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                <a
                  href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body-sm text-white/50 hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-body-sm text-white/50 hover:text-white transition-colors"
                >
                  {contact.phone}
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-body-sm text-white/50 hover:text-white transition-colors"
                >
                  {contact.email}
                </a>
              </div>

              <p className="text-caption text-white/30">
                &copy; {new Date().getFullYear()} Adventure Safaris East Africa
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
