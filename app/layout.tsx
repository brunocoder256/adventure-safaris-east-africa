import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Navbar } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/whatsapp";
import { BottomNav } from "@/components/navigation/BottomNav";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://adventuresafariseastafrica.com"
  ),
  title: {
    default: "Adventure Safaris East Africa | Premium Safari Experiences",
    template: "%s | Adventure Safaris East Africa",
  },
  description:
    "Discover the wild beauty of East Africa with premium safari experiences in Uganda, Kenya, Tanzania, and Rwanda. Gorilla trekking, Big Five safaris, and unforgettable wildlife adventures.",
  keywords: [
    "safari",
    "East Africa",
    "Uganda",
    "Kenya",
    "Tanzania",
    "Rwanda",
    "gorilla trekking",
    "Big Five",
    "wildlife safari",
    "adventure travel",
    "luxury safari",
  ],
  authors: [{ name: "Adventure Safaris East Africa" }],
  creator: "Adventure Safaris East Africa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://adventuresafariseastafrica.com",
    siteName: "Adventure Safaris East Africa",
    title: "Adventure Safaris East Africa | Premium Safari Experiences",
    description:
      "Discover the wild beauty of East Africa with premium safari experiences in Uganda, Kenya, Tanzania, and Rwanda.",
    images: [
      {
        url: "/images/safari-hero.jpg",
        width: 1920,
        height: 1080,
        alt: "Adventure Safaris East Africa - Safari Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adventure Safaris East Africa | Premium Safari Experiences",
    description:
      "Discover the wild beauty of East Africa with premium safari experiences.",
    images: ["/images/safari-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 pb-16 lg:pb-0">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <BottomNav />
        </SmoothScroll>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: "Adventure Safaris East Africa",
              description:
                "Premium safari experiences across Uganda, Kenya, Tanzania and Rwanda.",
              url: "https://adventuresafariseastafrica.com",
              telephone: "+256700000000",
              email: "info@adventuresafariseastafrica.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kampala",
                addressCountry: "UG",
              },
              areaServed: [
                { "@type": "Country", name: "Uganda" },
                { "@type": "Country", name: "Kenya" },
                { "@type": "Country", name: "Tanzania" },
                { "@type": "Country", name: "Rwanda" },
              ],
              sameAs: [
                "https://instagram.com/adventuresafariseastafrica",
                "https://facebook.com/adventuresafariseastafrica",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
