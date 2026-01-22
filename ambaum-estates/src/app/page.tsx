import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Home,
  Building2,
  TrendingUp,
  Key,
  ArrowRight,
  Star,
  Users,
  Shield,
  Clock,
  Heart,
  MapPin,
  ChevronRight,
  Play,
  Quote,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { PropertyCard } from "@/components/shared/property-card";

// Mock data for featured properties (replace with real data from API)
const featuredProperties = [
  {
    id: "1",
    slug: "luxury-villa-golden-mile",
    title: "Contemporary Villa with Panoramic Sea Views",
    price: 4950000,
    bedrooms: 5,
    bathrooms: 6,
    builtSize: 650,
    propertyType: "Villa",
    status: "ACTIVE",
    featured: true,
    exclusive: true,
    images: [{ url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80", alt: "Luxury villa exterior" }],
    area: { name: "Golden Mile", slug: "golden-mile" },
  },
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
    newListing: true,
    images: [{ url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", alt: "Penthouse with sea view" }],
    area: { name: "Puerto Banús", slug: "puerto-banus" },
  },
  {
    id: "3",
    slug: "modern-apartment-nueva-andalucia",
    title: "Modern Golf-Front Apartment",
    price: 895000,
    bedrooms: 2,
    bathrooms: 2,
    builtSize: 145,
    propertyType: "Apartment",
    status: "ACTIVE",
    featured: true,
    priceReduced: true,
    images: [{ url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", alt: "Modern apartment" }],
    area: { name: "Nueva Andalucía", slug: "nueva-andalucia" },
  },
];

// Value propositions
const valueProps = [
  {
    icon: Shield,
    title: "Dutch Precision",
    description: "Northern European professionalism with complete transparency in every transaction.",
  },
  {
    icon: Heart,
    title: "Personal Service",
    description: "Same dedication whether you're buying a €400K apartment or a €40M villa.",
  },
  {
    icon: Users,
    title: "Local Expertise",
    description: "20+ years combined experience in the Costa del Sol real estate market.",
  },
  {
    icon: Clock,
    title: "Full Support",
    description: "From property search to settling in – we handle everything.",
  },
  {
    icon: TrendingUp,
    title: "Market Knowledge",
    description: "Data-driven valuations and honest market assessments.",
  },
  {
    icon: Star,
    title: "Lifestyle Focus",
    description: "We don't just sell homes, we help you find your Mediterranean dream.",
  },
];

// Areas
const areas = [
  {
    name: "Marbella",
    slug: "marbella",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80",
    propertyCount: 156,
  },
  {
    name: "Golden Mile",
    slug: "golden-mile",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    propertyCount: 48,
  },
  {
    name: "Puerto Banús",
    slug: "puerto-banus",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    propertyCount: 87,
  },
  {
    name: "Nueva Andalucía",
    slug: "nueva-andalucia",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    propertyCount: 124,
  },
  {
    name: "Sierra Blanca",
    slug: "sierra-blanca",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80",
    propertyCount: 32,
  },
  {
    name: "Benahavís",
    slug: "benahavis",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    propertyCount: 95,
  },
];

// Testimonials
const testimonials = [
  {
    name: "Jan & Maria van der Berg",
    nationality: "NL",
    quote: "Ambaum Estates made our dream of owning a home in Marbella a reality. Their Dutch approach to business was exactly what we needed – clear, honest, and efficient.",
    propertyType: "Villa in Nueva Andalucía",
    rating: 5,
  },
  {
    name: "Thomas Müller",
    nationality: "DE",
    quote: "Professional service from start to finish. They understood exactly what we were looking for and found us the perfect apartment within our budget.",
    propertyType: "Apartment in Puerto Banús",
    rating: 5,
  },
  {
    name: "Sarah & James Wilson",
    nationality: "GB",
    quote: "Moving from the UK, we needed an agency that understood both cultures. Ambaum Estates exceeded our expectations in every way.",
    propertyType: "Townhouse in Estepona",
    rating: 5,
  },
];

// Quick link cards
const quickLinks = [
  {
    title: "First Time Buyer?",
    description: "Complete guide to buying property in Spain",
    href: "/services/buying",
    icon: Home,
  },
  {
    title: "Frontline Beach",
    description: "Wake up to the sound of waves",
    href: "/properties?feature=frontline-beach",
    icon: Building2,
  },
  {
    title: "Investment",
    description: "High-yield rental opportunities",
    href: "/services/investment",
    icon: TrendingUp,
  },
  {
    title: "Rentals",
    description: "Short and long-term options",
    href: "/properties?type=rent",
    icon: Key,
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center">
          {/* Background Video/Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
              alt="Luxury property in Costa del Sol"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 hero-overlay" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 container-wide text-center text-white py-20">
            <h1 className="font-display text-4xl md:text-5xl lg:text-display-lg mb-6 animate-fade-in-up">
              Dutch Standards,
              <br />
              <span className="text-gold">Mediterranean Living</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Discover luxury properties in Costa del Sol with the
              professionalism you expect and the lifestyle you deserve.
            </p>

            {/* Search Box */}
            <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8">
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-sm font-accent uppercase tracking-wide mb-2 text-left">
                      Type
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg bg-white text-charcoal border-0 focus:ring-2 focus:ring-gold">
                      <option>Buy</option>
                      <option>Rent</option>
                    </select>
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-accent uppercase tracking-wide mb-2 text-left">
                      Location
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg bg-white text-charcoal border-0 focus:ring-2 focus:ring-gold">
                      <option>All Areas</option>
                      <option>Marbella</option>
                      <option>Golden Mile</option>
                      <option>Puerto Banús</option>
                      <option>Nueva Andalucía</option>
                    </select>
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-sm font-accent uppercase tracking-wide mb-2 text-left">
                      Property Type
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg bg-white text-charcoal border-0 focus:ring-2 focus:ring-gold">
                      <option>All Types</option>
                      <option>Villa</option>
                      <option>Apartment</option>
                      <option>Penthouse</option>
                      <option>Townhouse</option>
                    </select>
                  </div>
                  <div className="md:col-span-1 flex items-end">
                    <Button variant="secondary" size="lg" className="w-full">
                      <Search size={18} />
                      Search
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-12 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div>
                <div className="text-4xl font-display font-semibold text-gold">500+</div>
                <div className="text-white/70">Properties Listed</div>
              </div>
              <div>
                <div className="text-4xl font-display font-semibold text-gold">€2B+</div>
                <div className="text-white/70">Portfolio Value</div>
              </div>
              <div>
                <div className="text-4xl font-display font-semibold text-gold">20+</div>
                <div className="text-white/70">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center pt-2">
              <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-8 bg-white relative -mt-16 z-20">
          <div className="container-wide">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group p-6 rounded-xl bg-sand-100 hover:bg-navy hover:text-white transition-all duration-300"
                >
                  <link.icon
                    size={28}
                    className="text-gold mb-3 group-hover:text-gold"
                  />
                  <h3 className="font-accent font-semibold mb-1">
                    {link.title}
                  </h3>
                  <p className="text-sm text-slate group-hover:text-white/70">
                    {link.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="section bg-cream">
          <div className="container-wide">
            <SectionHeading
              subtitle="Featured Properties"
              title="Handpicked Luxury Homes"
              description="Discover our selection of the finest properties available in Costa del Sol, personally curated by our team."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link href="/properties">
                  View All Properties
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Ambaum Estates */}
        <section className="section bg-navy text-white">
          <div className="container-wide">
            <SectionHeading
              subtitle="Why Choose Us"
              title="The Ambaum Difference"
              description="We combine Dutch precision with local expertise to deliver an exceptional real estate experience."
              variant="light"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {valueProps.map((prop, index) => (
                <div
                  key={index}
                  className="group p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center mb-4 group-hover:bg-gold/30 transition-colors">
                    <prop.icon size={24} className="text-gold" />
                  </div>
                  <h3 className="font-display text-xl mb-2">{prop.title}</h3>
                  <p className="text-white/70">{prop.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="secondary" size="lg" asChild>
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Areas Guide */}
        <section className="section bg-cream">
          <div className="container-wide">
            <SectionHeading
              subtitle="Explore Areas"
              title="Find Your Perfect Location"
              description="From the glamour of Puerto Banús to the tranquility of Benahavís, discover the best areas of Costa del Sol."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {areas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden"
                >
                  <Image
                    src={area.image}
                    alt={area.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h3 className="font-display text-2xl text-white mb-1">
                      {area.name}
                    </h3>
                    <p className="text-white/70 text-sm flex items-center gap-1">
                      <MapPin size={14} />
                      {area.propertyCount} Properties
                    </p>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex items-center gap-1 px-3 py-1.5 bg-white/20 backdrop-blur rounded-full text-white text-sm">
                      Explore <ChevronRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link href="/areas">
                  View All Areas
                  <ArrowRight size={18} />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section bg-sand-200">
          <div className="container-wide">
            <SectionHeading
              subtitle="Client Stories"
              title="What Our Clients Say"
              description="Don't just take our word for it – hear from families who found their Mediterranean dream with us."
            />

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 lg:p-8 shadow-soft"
                >
                  <Quote size={32} className="text-gold/30 mb-4" />
                  <p className="text-charcoal mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-sand-200 flex items-center justify-center text-lg">
                      {testimonial.nationality === "NL" && "🇳🇱"}
                      {testimonial.nationality === "DE" && "🇩🇪"}
                      {testimonial.nationality === "GB" && "🇬🇧"}
                    </div>
                    <div>
                      <p className="font-semibold text-navy">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-slate">
                        {testimonial.propertyType}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 mt-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="text-gold fill-gold"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-navy relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Image
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="container-wide relative z-10 text-center">
            <h2 className="font-display text-3xl md:text-4xl lg:text-display-sm text-white mb-6">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Book a consultation with our team and let us help you discover the
              perfect property in Costa del Sol.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="xl" asChild>
                <Link href="/contact">
                  Book a Consultation
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-navy" asChild>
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
