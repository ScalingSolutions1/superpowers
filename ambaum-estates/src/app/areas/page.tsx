import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Home, ArrowRight, ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "Area Guides | Costa del Sol",
  description:
    "Discover the best areas in Costa del Sol for luxury real estate. Expert guides to Marbella, Golden Mile, Puerto Banús, Nueva Andalucía, and more.",
  openGraph: {
    title: "Area Guides | Costa del Sol | Ambaum Estates",
    description:
      "Discover the best areas in Costa del Sol for luxury real estate. Expert guides to Marbella and surrounding areas.",
  },
};

// Mock area data
const areas = [
  {
    id: "1",
    name: "Golden Mile",
    slug: "golden-mile",
    region: "MARBELLA",
    shortDescription:
      "The most prestigious address in Marbella, home to iconic hotels and palatial estates.",
    coverImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    propertyCount: 45,
    priceRangeFrom: 2500000,
    priceRangeTo: 25000000,
    highlights: ["Beachfront", "Luxury Hotels", "Fine Dining", "Privacy"],
  },
  {
    id: "2",
    name: "Puerto Banús",
    slug: "puerto-banus",
    region: "MARBELLA",
    shortDescription:
      "World-famous marina with designer boutiques, superyachts, and vibrant nightlife.",
    coverImage:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    propertyCount: 62,
    priceRangeFrom: 800000,
    priceRangeTo: 15000000,
    highlights: ["Marina", "Nightlife", "Shopping", "Restaurants"],
  },
  {
    id: "3",
    name: "Nueva Andalucía",
    slug: "nueva-andalucia",
    region: "MARBELLA",
    shortDescription:
      "The Golf Valley, surrounded by championship courses and stunning mountain views.",
    coverImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    propertyCount: 128,
    priceRangeFrom: 500000,
    priceRangeTo: 12000000,
    highlights: ["Golf Courses", "Mountain Views", "Family-Friendly", "International Schools"],
  },
  {
    id: "4",
    name: "Sierra Blanca",
    slug: "sierra-blanca",
    region: "MARBELLA",
    shortDescription:
      "Exclusive gated community on the mountainside with panoramic sea and golf views.",
    coverImage:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    propertyCount: 23,
    priceRangeFrom: 3000000,
    priceRangeTo: 20000000,
    highlights: ["Gated Community", "Sea Views", "Privacy", "Modern Architecture"],
  },
  {
    id: "5",
    name: "Marbella Centro",
    slug: "marbella-centro",
    region: "MARBELLA",
    shortDescription:
      "Historic old town with charming plazas, boutiques, and authentic Andalusian culture.",
    coverImage:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
    propertyCount: 34,
    priceRangeFrom: 400000,
    priceRangeTo: 5000000,
    highlights: ["Old Town", "Culture", "Beach Access", "Restaurants"],
  },
  {
    id: "6",
    name: "Benahavís",
    slug: "benahavis",
    region: "MARBELLA",
    shortDescription:
      "Mountain village known for gastronomy and access to premium golf resorts.",
    coverImage:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
    propertyCount: 87,
    priceRangeFrom: 350000,
    priceRangeTo: 8000000,
    highlights: ["Gastronomy", "Golf", "Nature", "Tranquility"],
  },
  {
    id: "7",
    name: "Estepona",
    slug: "estepona",
    region: "COSTA_DEL_SOL",
    shortDescription:
      "Charming coastal town with beautiful beaches and a growing luxury property market.",
    coverImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    propertyCount: 156,
    priceRangeFrom: 250000,
    priceRangeTo: 6000000,
    highlights: ["Beaches", "Marina", "Old Town", "Value"],
  },
  {
    id: "8",
    name: "La Zagaleta",
    slug: "la-zagaleta",
    region: "MARBELLA",
    shortDescription:
      "Europe's most exclusive private estate with 24/7 security and two golf courses.",
    coverImage:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
    propertyCount: 12,
    priceRangeFrom: 5000000,
    priceRangeTo: 50000000,
    highlights: ["Ultra-Luxury", "Private Estate", "Golf", "Maximum Privacy"],
  },
];

const regions = [
  { name: "All Areas", count: areas.length },
  { name: "Marbella", count: areas.filter((a) => a.region === "MARBELLA").length },
  { name: "Costa del Sol", count: areas.filter((a) => a.region === "COSTA_DEL_SOL").length },
];

export default function AreasPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream">
        {/* Hero */}
        <section className="bg-navy py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1920&q=80"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <nav className="flex items-center gap-2 text-sm text-white/60 mb-4">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight size={16} />
                <span className="text-white">Area Guides</span>
              </nav>
              <h1 className="font-display text-4xl lg:text-5xl text-white mb-4">
                Discover Costa del Sol
              </h1>
              <p className="text-xl text-white/80 mb-6">
                Expert guides to the most desirable neighborhoods in Marbella and
                the Costa del Sol. Find your perfect location for luxury living.
              </p>
              <div className="flex flex-wrap gap-3">
                {regions.map((region) => (
                  <span
                    key={region.name}
                    className="px-4 py-2 bg-white/10 backdrop-blur rounded-full text-white text-sm"
                  >
                    {region.name} ({region.count})
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Areas */}
        <section className="py-16">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              {/* Golden Mile - Featured Large */}
              <Link
                href="/areas/golden-mile"
                className="group relative h-[500px] rounded-2xl overflow-hidden"
              >
                <Image
                  src={areas[0].coverImage}
                  alt={areas[0].name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="inline-block px-3 py-1 bg-gold text-white text-xs font-semibold rounded mb-3">
                    MOST PRESTIGIOUS
                  </span>
                  <h2 className="font-display text-3xl text-white mb-2">
                    {areas[0].name}
                  </h2>
                  <p className="text-white/80 mb-4">{areas[0].shortDescription}</p>
                  <div className="flex items-center gap-6 text-white/70 text-sm">
                    <span className="flex items-center gap-1">
                      <Home size={16} />
                      {areas[0].propertyCount} properties
                    </span>
                    <span>
                      From {formatPrice(areas[0].priceRangeFrom, { compact: true })}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Puerto Banús - Featured Large */}
              <Link
                href="/areas/puerto-banus"
                className="group relative h-[500px] rounded-2xl overflow-hidden"
              >
                <Image
                  src={areas[1].coverImage}
                  alt={areas[1].name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="inline-block px-3 py-1 bg-gold text-white text-xs font-semibold rounded mb-3">
                    MARINA LIFESTYLE
                  </span>
                  <h2 className="font-display text-3xl text-white mb-2">
                    {areas[1].name}
                  </h2>
                  <p className="text-white/80 mb-4">{areas[1].shortDescription}</p>
                  <div className="flex items-center gap-6 text-white/70 text-sm">
                    <span className="flex items-center gap-1">
                      <Home size={16} />
                      {areas[1].propertyCount} properties
                    </span>
                    <span>
                      From {formatPrice(areas[1].priceRangeFrom, { compact: true })}
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* All Areas Grid */}
            <h2 className="font-display text-2xl text-navy mb-8">All Areas</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {areas.slice(2).map((area) => (
                <Link
                  key={area.id}
                  href={`/areas/${area.slug}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-shadow"
                >
                  <div className="relative h-48">
                    <Image
                      src={area.coverImage}
                      alt={area.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-display text-xl text-white">
                        {area.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-slate text-sm mb-4 line-clamp-2">
                      {area.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {area.highlights.slice(0, 3).map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2 py-1 bg-sand-200 rounded text-xs text-charcoal"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate">
                        <Home size={14} className="inline mr-1" />
                        {area.propertyCount} properties
                      </span>
                      <span className="text-navy font-medium">
                        From {formatPrice(area.priceRangeFrom, { compact: true })}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 bg-sand-200">
          <div className="container-wide">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display text-3xl text-navy mb-4">
                Explore the Region
              </h2>
              <p className="text-slate">
                Costa del Sol stretches along the Mediterranean coast of Andalusia,
                offering diverse neighborhoods from bustling marina towns to
                tranquil mountain retreats.
              </p>
            </div>

            <div className="relative h-[500px] rounded-xl overflow-hidden shadow-soft-lg bg-sand-300 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-navy/30 mx-auto mb-4" />
                <p className="text-slate mb-4">Interactive map coming soon</p>
                <Button variant="outline" asChild>
                  <a
                    href="https://maps.google.com/?q=Marbella,Spain"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View in Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Lifestyle Categories */}
        <section className="py-16">
          <div className="container-wide">
            <h2 className="font-display text-3xl text-navy mb-8 text-center">
              Find Your Lifestyle
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Beachfront Living",
                  description: "Wake up to Mediterranean waves",
                  areas: ["Golden Mile", "Estepona", "Marbella Centro"],
                  icon: "🏖️",
                },
                {
                  title: "Golf Paradise",
                  description: "Championship courses at your doorstep",
                  areas: ["Nueva Andalucía", "Benahavís", "La Zagaleta"],
                  icon: "⛳",
                },
                {
                  title: "Marina Life",
                  description: "Superyachts and sunset cocktails",
                  areas: ["Puerto Banús", "Estepona", "Marbella Centro"],
                  icon: "⛵",
                },
                {
                  title: "Mountain Retreat",
                  description: "Privacy and panoramic views",
                  areas: ["Sierra Blanca", "La Zagaleta", "Benahavís"],
                  icon: "🏔️",
                },
              ].map((category) => (
                <div
                  key={category.title}
                  className="bg-white rounded-xl p-6 shadow-soft hover:shadow-soft-md transition-shadow"
                >
                  <span className="text-4xl mb-4 block">{category.icon}</span>
                  <h3 className="font-display text-lg text-navy mb-2">
                    {category.title}
                  </h3>
                  <p className="text-slate text-sm mb-4">{category.description}</p>
                  <div className="space-y-2">
                    {category.areas.map((area) => (
                      <Link
                        key={area}
                        href={`/areas/${area.toLowerCase().replace(/\s+/g, "-")}`}
                        className="flex items-center gap-2 text-sm text-charcoal hover:text-gold transition-colors"
                      >
                        <ArrowRight size={12} />
                        {area}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-navy">
          <div className="container-wide text-center">
            <h2 className="font-display text-3xl text-white mb-4">
              Not Sure Which Area is Right for You?
            </h2>
            <p className="text-white/80 max-w-xl mx-auto mb-8">
              Our local experts have lived and worked in the Costa del Sol for
              years. Let us help you find the perfect neighborhood for your
              lifestyle and investment goals.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="secondary" size="lg" asChild>
                <Link href="/contact">Book a Consultation</Link>
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white/10" asChild>
                <Link href="/properties">Browse Properties</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
