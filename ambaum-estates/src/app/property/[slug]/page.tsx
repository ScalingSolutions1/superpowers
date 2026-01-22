import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Bed,
  Bath,
  Square,
  MapPin,
  Heart,
  Share2,
  Download,
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  MessageSquare,
  Home,
  Calendar,
  Compass,
  Thermometer,
  Car,
  TreeDeciduous,
  Check,
  Play,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/shared/property-card";
import { formatPrice, formatArea, formatPropertyType } from "@/lib/utils/format";
import PropertyGallery from "./property-gallery";
import PropertyInquiryForm from "./inquiry-form";

// Mock property data - replace with actual data fetching
const getProperty = async (slug: string) => {
  // This would be a database query in production
  return {
    id: "1",
    reference: "AE-001",
    slug,
    title: "Contemporary Villa with Panoramic Sea Views",
    description: `This stunning contemporary villa offers the ultimate in luxury living on the prestigious Golden Mile. With breathtaking panoramic views of the Mediterranean Sea and the African coastline, this property is a true masterpiece of modern architecture.

Spread across three levels, the villa features an open-plan living area that seamlessly connects to the expansive terrace and infinity pool. The gourmet kitchen is equipped with top-of-the-line Gaggenau appliances, perfect for entertaining.

The master suite occupies the entire top floor, with a private terrace, walk-in dressing room, and a spa-like bathroom with sea views. Four additional en-suite bedrooms provide ample space for family and guests.

Additional features include a home cinema, wine cellar, gym, staff quarters, and a 4-car garage. The property is set within beautifully landscaped gardens with mature Mediterranean plants and an automated irrigation system.

Located just minutes from the best restaurants, beach clubs, and golf courses, this villa offers both privacy and convenience in one of Marbella's most sought-after locations.`,
    price: 4950000,
    priceOnRequest: false,
    previousPrice: 5250000,
    priceReduced: true,
    bedrooms: 5,
    bathrooms: 6,
    builtSize: 650,
    plotSize: 1200,
    terraceSize: 200,
    floors: 3,
    garageSpaces: 4,
    yearBuilt: 2020,
    energyRating: "A",
    orientation: "South",
    propertyType: "VILLA",
    status: "ACTIVE",
    listingType: "SALE",
    featured: true,
    exclusive: true,
    virtualTourUrl: "https://matterport.com/example",
    area: {
      id: "1",
      name: "Golden Mile",
      slug: "golden-mile",
    },
    images: [
      { id: "1", url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80", alt: "Villa exterior", isPrimary: true },
      { id: "2", url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80", alt: "Living room" },
      { id: "3", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80", alt: "Pool area" },
      { id: "4", url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=80", alt: "Kitchen" },
      { id: "5", url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80", alt: "Master bedroom" },
      { id: "6", url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80", alt: "Terrace view" },
    ],
    features: [
      { name: "Infinity Pool", category: "POOL" },
      { name: "Sea Views", category: "VIEWS" },
      { name: "Private Garden", category: "GARDEN" },
      { name: "Home Cinema", category: "INTERIOR" },
      { name: "Wine Cellar", category: "INTERIOR" },
      { name: "Gym", category: "SPORTS" },
      { name: "Underfloor Heating", category: "CLIMATE" },
      { name: "Air Conditioning", category: "CLIMATE" },
      { name: "Smart Home System", category: "TECH" },
      { name: "24h Security", category: "SECURITY" },
      { name: "Alarm System", category: "SECURITY" },
      { name: "4-Car Garage", category: "PARKING" },
    ],
    agent: {
      id: "1",
      name: "Hans van der Berg",
      title: "Senior Property Consultant",
      photo: null,
      phone: "+34 XXX XXX XXX",
      whatsapp: "+34 XXX XXX XXX",
      email: "hans@ambaumestates.com",
      languages: ["en", "nl", "de", "es"],
    },
  };
};

// Generate metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getProperty(slug);

  return {
    title: `${property.title} | ${formatPropertyType(property.propertyType)} for Sale`,
    description: `${property.bedrooms} bedroom ${formatPropertyType(property.propertyType).toLowerCase()} for sale in ${property.area.name}. ${formatArea(property.builtSize)} built, ${formatArea(property.plotSize)} plot. ${formatPrice(property.price)}`,
    openGraph: {
      title: `${property.title} | Ambaum Estates`,
      description: `Luxury ${formatPropertyType(property.propertyType)} in ${property.area.name}`,
      images: property.images[0] ? [{ url: property.images[0].url }] : [],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getProperty(slug);

  // Group features by category
  const featuresByCategory = property.features.reduce((acc, feature) => {
    if (!acc[feature.category]) {
      acc[feature.category] = [];
    }
    acc[feature.category].push(feature.name);
    return acc;
  }, {} as Record<string, string[]>);

  // Similar properties mock
  const similarProperties = [
    {
      id: "2",
      slug: "penthouse-puerto-banus",
      title: "Stunning Penthouse in Puerto Banús Marina",
      price: 2750000,
      bedrooms: 3,
      bathrooms: 3,
      builtSize: 280,
      propertyType: "Penthouse",
      status: "ACTIVE",
      featured: true,
      images: [{ url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", alt: "Penthouse" }],
      area: { name: "Puerto Banús", slug: "puerto-banus" },
    },
    {
      id: "3",
      slug: "villa-nueva-andalucia",
      title: "Elegant Villa in Nueva Andalucía",
      price: 3850000,
      bedrooms: 4,
      bathrooms: 5,
      builtSize: 520,
      propertyType: "Villa",
      status: "ACTIVE",
      images: [{ url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", alt: "Villa" }],
      area: { name: "Nueva Andalucía", slug: "nueva-andalucia" },
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream">
        {/* Breadcrumb */}
        <div className="bg-sand-100 border-b border-sand-200">
          <div className="container-wide py-4">
            <nav className="flex items-center gap-2 text-sm text-slate">
              <Link href="/" className="hover:text-navy transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/properties" className="hover:text-navy transition-colors">
                Properties
              </Link>
              <span>/</span>
              <Link
                href={`/areas/${property.area.slug}`}
                className="hover:text-navy transition-colors"
              >
                {property.area.name}
              </Link>
              <span>/</span>
              <span className="text-navy">{property.reference}</span>
            </nav>
          </div>
        </div>

        {/* Property Gallery */}
        <PropertyGallery images={property.images} title={property.title} />

        {/* Main Content */}
        <section className="py-12">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Left Column - Details */}
              <div className="lg:col-span-2 space-y-8">
                {/* Header */}
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="badge badge-exclusive">Exclusive</span>
                    {property.priceReduced && (
                      <span className="badge badge-reduced">Price Reduced</span>
                    )}
                    <span className="text-sm text-slate">
                      Ref: {property.reference}
                    </span>
                  </div>
                  <h1 className="font-display text-3xl lg:text-4xl text-navy mb-4">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-2 text-slate">
                    <MapPin size={18} />
                    <span>{property.area.name}, Costa del Sol</span>
                  </div>
                </div>

                {/* Price & Quick Stats */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-white rounded-xl shadow-soft">
                  <div>
                    <p className="text-sm text-slate mb-1">Price</p>
                    <p className="price-tag price-tag-large">
                      {formatPrice(property.price)}
                    </p>
                    {property.priceReduced && property.previousPrice && (
                      <p className="text-sm text-slate line-through">
                        {formatPrice(property.previousPrice)}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-6">
                    <div className="text-center">
                      <Bed size={24} className="mx-auto text-navy mb-1" />
                      <p className="font-semibold text-navy">{property.bedrooms}</p>
                      <p className="text-xs text-slate">Bedrooms</p>
                    </div>
                    <div className="text-center">
                      <Bath size={24} className="mx-auto text-navy mb-1" />
                      <p className="font-semibold text-navy">{property.bathrooms}</p>
                      <p className="text-xs text-slate">Bathrooms</p>
                    </div>
                    <div className="text-center">
                      <Square size={24} className="mx-auto text-navy mb-1" />
                      <p className="font-semibold text-navy">{property.builtSize}</p>
                      <p className="text-xs text-slate">m² Built</p>
                    </div>
                    <div className="text-center">
                      <TreeDeciduous size={24} className="mx-auto text-navy mb-1" />
                      <p className="font-semibold text-navy">{property.plotSize}</p>
                      <p className="text-xs text-slate">m² Plot</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h2 className="font-display text-2xl text-navy mb-4">
                    Property Description
                  </h2>
                  <div className="prose prose-slate max-w-none">
                    {property.description.split("\n\n").map((paragraph, index) => (
                      <p key={index} className="mb-4 text-charcoal leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h2 className="font-display text-2xl text-navy mb-6">
                    Features & Amenities
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(featuresByCategory).map(([category, features]) => (
                      <div key={category} className="bg-white rounded-xl p-5 shadow-soft">
                        <h3 className="font-accent font-semibold text-navy text-sm uppercase tracking-wide mb-3">
                          {category.replace("_", " ")}
                        </h3>
                        <ul className="space-y-2">
                          {features.map((feature) => (
                            <li key={feature} className="flex items-center gap-2 text-charcoal">
                              <Check size={16} className="text-gold" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specifications */}
                <div>
                  <h2 className="font-display text-2xl text-navy mb-6">
                    Property Details
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { label: "Property Type", value: formatPropertyType(property.propertyType), icon: Home },
                      { label: "Built Size", value: formatArea(property.builtSize), icon: Square },
                      { label: "Plot Size", value: formatArea(property.plotSize), icon: TreeDeciduous },
                      { label: "Terrace Size", value: formatArea(property.terraceSize), icon: Square },
                      { label: "Bedrooms", value: property.bedrooms, icon: Bed },
                      { label: "Bathrooms", value: property.bathrooms, icon: Bath },
                      { label: "Floors", value: property.floors, icon: Home },
                      { label: "Garage", value: `${property.garageSpaces} cars`, icon: Car },
                      { label: "Year Built", value: property.yearBuilt, icon: Calendar },
                      { label: "Orientation", value: property.orientation, icon: Compass },
                      { label: "Energy Rating", value: property.energyRating, icon: Thermometer },
                    ].map((spec) => (
                      <div key={spec.label} className="p-4 bg-sand-100 rounded-lg">
                        <spec.icon size={18} className="text-gold mb-2" />
                        <p className="text-xs text-slate uppercase tracking-wide">{spec.label}</p>
                        <p className="font-semibold text-navy">{spec.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Virtual Tour */}
                {property.virtualTourUrl && (
                  <div>
                    <h2 className="font-display text-2xl text-navy mb-4">
                      Virtual Tour
                    </h2>
                    <div className="relative aspect-video bg-navy/10 rounded-xl overflow-hidden flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center mx-auto mb-4">
                          <Play size={32} className="text-navy ml-1" />
                        </div>
                        <p className="text-navy font-medium">
                          Click to start virtual tour
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Location */}
                <div>
                  <h2 className="font-display text-2xl text-navy mb-4">
                    Location
                  </h2>
                  <p className="text-slate mb-4">
                    {property.area.name}, Marbella, Costa del Sol, Spain
                  </p>
                  <div className="relative h-80 bg-sand-200 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin size={48} className="text-navy/30 mx-auto mb-2" />
                        <p className="text-slate">Map coming soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-6">
                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Heart size={16} />
                      Save
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Share2 size={16} />
                      Share
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download size={16} />
                      Brochure
                    </Button>
                  </div>

                  {/* Agent Card */}
                  <div className="bg-white rounded-xl shadow-soft p-6">
                    <h3 className="font-display text-lg text-navy mb-4">
                      Your Contact
                    </h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-full bg-sand-200 flex items-center justify-center">
                        <span className="text-xl font-display text-navy">
                          {property.agent.name.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-navy">{property.agent.name}</p>
                        <p className="text-sm text-slate">{property.agent.title}</p>
                        <div className="flex gap-1 mt-1">
                          {property.agent.languages.map((lang) => (
                            <span
                              key={lang}
                              className="px-1.5 py-0.5 bg-sand-100 rounded text-xs text-slate uppercase"
                            >
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <a
                        href={`tel:${property.agent.phone}`}
                        className="flex items-center gap-3 p-3 rounded-lg bg-sand-100 hover:bg-sand-200 transition-colors"
                      >
                        <Phone size={18} className="text-navy" />
                        <span className="text-charcoal">{property.agent.phone}</span>
                      </a>
                      <a
                        href={`https://wa.me/${property.agent.whatsapp?.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors"
                      >
                        <MessageSquare size={18} className="text-[#25D366]" />
                        <span className="text-charcoal">WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${property.agent.email}`}
                        className="flex items-center gap-3 p-3 rounded-lg bg-sand-100 hover:bg-sand-200 transition-colors"
                      >
                        <Mail size={18} className="text-navy" />
                        <span className="text-charcoal">{property.agent.email}</span>
                      </a>
                    </div>
                  </div>

                  {/* Inquiry Form */}
                  <PropertyInquiryForm
                    propertyReference={property.reference}
                    propertyTitle={property.title}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Similar Properties */}
        <section className="py-16 bg-sand-200">
          <div className="container-wide">
            <h2 className="font-display text-3xl text-navy mb-8">
              Similar Properties
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
