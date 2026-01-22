import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  MapPin,
  Home,
  ChevronRight,
  Check,
  Sun,
  Thermometer,
  Umbrella,
  Car,
  Plane,
  School,
  ShoppingBag,
  Utensils,
  Dumbbell,
  Waves,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/shared/property-card";
import { formatPrice } from "@/lib/utils/format";

// Mock area data
const areasData: Record<string, AreaData> = {
  "golden-mile": {
    id: "1",
    name: "Golden Mile",
    slug: "golden-mile",
    region: "MARBELLA",
    tagline: "The Most Prestigious Address in Marbella",
    description: `The Golden Mile is Marbella's most exclusive stretch of coastline, running from the town center to Puerto Banús. This legendary boulevard is home to some of the most valuable real estate in Europe, featuring palatial estates hidden behind lush gardens, world-class hotels like Marbella Club and Puente Romano, and direct beach access.

Living on the Golden Mile means having the best of both worlds: the privacy of estate living combined with immediate access to fine dining, luxury shopping, and Marbella's famous beach clubs. The area attracts royalty, celebrities, and successful entrepreneurs who value discretion and security.

Properties here range from classic Mediterranean villas to ultra-modern architectural masterpieces, many with their own private beach access or within the grounds of five-star resorts.`,
    coverImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    ],
    propertyCount: 45,
    priceRangeFrom: 2500000,
    priceRangeTo: 25000000,
    highlights: [
      "Beachfront Location",
      "5-Star Hotels",
      "Fine Dining",
      "Ultimate Privacy",
      "Beach Clubs",
      "Security",
    ],
    amenities: [
      { icon: "waves", label: "Beach Access", distance: "Direct" },
      { icon: "utensils", label: "Fine Dining", distance: "Walking" },
      { icon: "shopping", label: "Luxury Shopping", distance: "5 min" },
      { icon: "plane", label: "Málaga Airport", distance: "45 min" },
      { icon: "school", label: "International Schools", distance: "10 min" },
      { icon: "golf", label: "Golf Courses", distance: "10 min" },
    ],
    climate: {
      avgTemp: "19°C",
      sunnyDays: "320+",
      rainfall: "500mm/year",
    },
    neighboringAreas: ["Puerto Banús", "Marbella Centro", "Sierra Blanca"],
  },
  "puerto-banus": {
    id: "2",
    name: "Puerto Banús",
    slug: "puerto-banus",
    region: "MARBELLA",
    tagline: "Where Glamour Meets the Mediterranean",
    description: `Puerto Banús is the social heart of the Costa del Sol and one of the world's most famous marinas. Built in 1970 by José Banús as a luxury marina village, it has evolved into an international playground for the jet-set, featuring superyachts, designer boutiques, and some of Spain's most exclusive nightclubs.

The area offers a unique combination of waterfront living, vibrant nightlife, and upscale shopping. From your apartment or penthouse, you can watch mega-yachts glide past while sipping your morning coffee. By evening, the promenade comes alive with diners at waterfront restaurants and visitors admiring the boats.

Real estate options range from modern marina apartments with yacht berths to expansive penthouses with panoramic sea views, and exclusive villas in the hills behind the port.`,
    coverImage:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    propertyCount: 62,
    priceRangeFrom: 800000,
    priceRangeTo: 15000000,
    highlights: [
      "Marina Living",
      "Designer Shopping",
      "Nightlife",
      "Beach Clubs",
      "Restaurants",
      "Superyachts",
    ],
    amenities: [
      { icon: "waves", label: "Beach", distance: "Walking" },
      { icon: "utensils", label: "Restaurants", distance: "Direct" },
      { icon: "shopping", label: "Designer Shops", distance: "Direct" },
      { icon: "plane", label: "Málaga Airport", distance: "50 min" },
      { icon: "gym", label: "Fitness Centers", distance: "5 min" },
      { icon: "golf", label: "Golf Courses", distance: "10 min" },
    ],
    climate: {
      avgTemp: "19°C",
      sunnyDays: "320+",
      rainfall: "500mm/year",
    },
    neighboringAreas: ["Golden Mile", "Nueva Andalucía", "San Pedro"],
  },
  "nueva-andalucia": {
    id: "3",
    name: "Nueva Andalucía",
    slug: "nueva-andalucia",
    region: "MARBELLA",
    tagline: "The Heart of Golf Valley",
    description: `Nueva Andalucía, known as the Golf Valley, is one of the most sought-after residential areas in Marbella. Surrounded by several championship golf courses including Las Brisas, Los Naranjos, and Aloha, this area offers an unparalleled golf lifestyle combined with mountain views and Mediterranean sunshine.

The neighborhood attracts an international community of families, golf enthusiasts, and professionals who appreciate its blend of tranquility and convenience. With excellent international schools nearby, modern supermarkets, and easy access to Puerto Banús, Nueva Andalucía offers all the amenities of urban living while maintaining a relaxed, residential atmosphere.

Property styles range from contemporary apartments and townhouses to grand villas with private pools and golf course frontage.`,
    coverImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    propertyCount: 128,
    priceRangeFrom: 500000,
    priceRangeTo: 12000000,
    highlights: [
      "Golf Courses",
      "Mountain Views",
      "Family-Friendly",
      "International Schools",
      "Restaurants",
      "Supermarkets",
    ],
    amenities: [
      { icon: "golf", label: "Golf Courses", distance: "Direct" },
      { icon: "school", label: "International Schools", distance: "5 min" },
      { icon: "shopping", label: "Supermarkets", distance: "5 min" },
      { icon: "plane", label: "Málaga Airport", distance: "55 min" },
      { icon: "waves", label: "Beach", distance: "10 min" },
      { icon: "utensils", label: "Restaurants", distance: "Walking" },
    ],
    climate: {
      avgTemp: "18°C",
      sunnyDays: "320+",
      rainfall: "500mm/year",
    },
    neighboringAreas: ["Puerto Banús", "Benahavís", "San Pedro"],
  },
};

// Mock properties for area
const mockProperties = [
  {
    id: "1",
    title: "Stunning Modern Villa with Sea Views",
    slug: "stunning-modern-villa-sea-views",
    propertyType: "Villa",
    status: "ACTIVE",
    price: 4500000,
    bedrooms: 5,
    bathrooms: 5,
    builtSize: 650,
    images: [{ url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80", alt: "Villa exterior" }],
    area: { name: "Golden Mile", slug: "golden-mile" },
    newListing: true,
    exclusive: false,
  },
  {
    id: "2",
    title: "Elegant Penthouse in Prime Location",
    slug: "elegant-penthouse-prime-location",
    propertyType: "Penthouse",
    status: "ACTIVE",
    price: 2200000,
    bedrooms: 3,
    bathrooms: 3,
    builtSize: 280,
    images: [{ url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", alt: "Penthouse view" }],
    area: { name: "Golden Mile", slug: "golden-mile" },
    newListing: false,
    exclusive: true,
  },
  {
    id: "3",
    title: "Contemporary Frontline Beach Villa",
    slug: "contemporary-frontline-beach-villa",
    propertyType: "Villa",
    status: "ACTIVE",
    price: 8500000,
    bedrooms: 6,
    bathrooms: 7,
    builtSize: 850,
    images: [{ url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", alt: "Beachfront villa" }],
    area: { name: "Golden Mile", slug: "golden-mile" },
    newListing: false,
    exclusive: false,
  },
];

interface AreaData {
  id: string;
  name: string;
  slug: string;
  region: string;
  tagline: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  propertyCount: number;
  priceRangeFrom: number;
  priceRangeTo: number;
  highlights: string[];
  amenities: { icon: string; label: string; distance: string }[];
  climate: { avgTemp: string; sunnyDays: string; rainfall: string };
  neighboringAreas: string[];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = areasData[slug];

  if (!area) {
    return {
      title: "Area Not Found",
    };
  }

  return {
    title: `${area.name} | Area Guide`,
    description: `Discover luxury properties in ${area.name}, Costa del Sol. ${area.tagline}. ${area.propertyCount} properties from ${formatPrice(area.priceRangeFrom, { compact: true })}.`,
    openGraph: {
      title: `${area.name} | Area Guide | Ambaum Estates`,
      description: area.tagline,
      images: [area.coverImage],
    },
  };
}

// Generate static params for known areas
export async function generateStaticParams() {
  return Object.keys(areasData).map((slug) => ({ slug }));
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  waves: Waves,
  utensils: Utensils,
  shopping: ShoppingBag,
  plane: Plane,
  school: School,
  golf: Dumbbell,
  gym: Dumbbell,
  car: Car,
};

export default async function AreaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const area = areasData[slug];

  if (!area) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream">
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[500px]">
          <Image
            src={area.coverImage}
            alt={area.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="container-wide pb-12">
              <nav className="flex items-center gap-2 text-sm text-white/60 mb-4">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight size={16} />
                <Link href="/areas" className="hover:text-white transition-colors">
                  Area Guides
                </Link>
                <ChevronRight size={16} />
                <span className="text-white">{area.name}</span>
              </nav>
              <h1 className="font-display text-4xl lg:text-5xl text-white mb-3">
                {area.name}
              </h1>
              <p className="text-xl text-white/90 mb-6">{area.tagline}</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-lg text-white">
                  <Home size={18} />
                  <span>{area.propertyCount} Properties</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur rounded-lg text-white">
                  <MapPin size={18} />
                  <span>Marbella, Costa del Sol</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats Bar */}
        <section className="bg-navy py-6">
          <div className="container-wide">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-gold text-2xl font-semibold">
                  {formatPrice(area.priceRangeFrom, { compact: true })}
                </p>
                <p className="text-white/60 text-sm">Starting Price</p>
              </div>
              <div>
                <p className="text-gold text-2xl font-semibold">
                  {formatPrice(area.priceRangeTo, { compact: true })}
                </p>
                <p className="text-white/60 text-sm">Top Range</p>
              </div>
              <div>
                <p className="text-gold text-2xl font-semibold">
                  {area.climate.avgTemp}
                </p>
                <p className="text-white/60 text-sm">Average Temperature</p>
              </div>
              <div>
                <p className="text-gold text-2xl font-semibold">
                  {area.climate.sunnyDays}
                </p>
                <p className="text-white/60 text-sm">Sunny Days/Year</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Description */}
              <div className="lg:col-span-2">
                <h2 className="font-display text-2xl text-navy mb-6">
                  About {area.name}
                </h2>
                <div className="prose prose-lg max-w-none">
                  {area.description.split("\n\n").map((paragraph, idx) => (
                    <p key={idx} className="text-slate mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Highlights */}
                <div className="mt-8">
                  <h3 className="font-display text-xl text-navy mb-4">
                    Area Highlights
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {area.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-soft"
                      >
                        <Check size={18} className="text-gold" />
                        <span className="text-charcoal text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gallery */}
                <div className="mt-12">
                  <h3 className="font-display text-xl text-navy mb-4">Gallery</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {area.galleryImages.map((image, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-[4/3] rounded-lg overflow-hidden"
                      >
                        <Image
                          src={image}
                          alt={`${area.name} - Image ${idx + 1}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Amenities Card */}
                <div className="bg-white rounded-xl shadow-soft p-6 mb-6">
                  <h3 className="font-display text-lg text-navy mb-4">
                    Nearby Amenities
                  </h3>
                  <div className="space-y-4">
                    {area.amenities.map((amenity) => {
                      const IconComponent = iconMap[amenity.icon] || MapPin;
                      return (
                        <div
                          key={amenity.label}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-sand-200 flex items-center justify-center">
                              <IconComponent size={18} className="text-navy" />
                            </div>
                            <span className="text-charcoal">{amenity.label}</span>
                          </div>
                          <span className="text-sm text-slate">
                            {amenity.distance}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Climate Card */}
                <div className="bg-white rounded-xl shadow-soft p-6 mb-6">
                  <h3 className="font-display text-lg text-navy mb-4">Climate</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <Thermometer size={24} className="text-gold mx-auto mb-2" />
                      <p className="font-semibold text-navy">
                        {area.climate.avgTemp}
                      </p>
                      <p className="text-xs text-slate">Avg Temp</p>
                    </div>
                    <div className="text-center">
                      <Sun size={24} className="text-gold mx-auto mb-2" />
                      <p className="font-semibold text-navy">
                        {area.climate.sunnyDays}
                      </p>
                      <p className="text-xs text-slate">Sunny Days</p>
                    </div>
                    <div className="text-center">
                      <Umbrella size={24} className="text-gold mx-auto mb-2" />
                      <p className="font-semibold text-navy">
                        {area.climate.rainfall}
                      </p>
                      <p className="text-xs text-slate">Rainfall</p>
                    </div>
                  </div>
                </div>

                {/* Neighboring Areas */}
                <div className="bg-white rounded-xl shadow-soft p-6 mb-6">
                  <h3 className="font-display text-lg text-navy mb-4">
                    Neighboring Areas
                  </h3>
                  <div className="space-y-2">
                    {area.neighboringAreas.map((neighborArea) => (
                      <Link
                        key={neighborArea}
                        href={`/areas/${neighborArea.toLowerCase().replace(/\s+/g, "-")}`}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-sand-100 transition-colors"
                      >
                        <span className="text-charcoal">{neighborArea}</span>
                        <ChevronRight size={16} className="text-slate" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* CTA Card */}
                <div className="bg-navy rounded-xl p-6 text-white">
                  <h3 className="font-display text-lg mb-3">
                    Interested in {area.name}?
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    Get personalized property recommendations and expert guidance
                    from our local team.
                  </p>
                  <Button variant="secondary" className="w-full" asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Properties in Area */}
        <section className="py-16 bg-sand-200">
          <div className="container-wide">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-display text-2xl text-navy mb-2">
                  Properties in {area.name}
                </h2>
                <p className="text-slate">
                  {area.propertyCount} luxury properties available
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link href={`/properties?area=${area.slug}`}>View All</Link>
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>

        {/* Back to Areas */}
        <section className="py-12 bg-cream">
          <div className="container-wide text-center">
            <Link
              href="/areas"
              className="inline-flex items-center gap-2 text-navy hover:text-gold transition-colors"
            >
              <ChevronRight size={16} className="rotate-180" />
              Explore More Areas
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
