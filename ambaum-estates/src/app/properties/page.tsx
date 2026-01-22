import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { SlidersHorizontal, Grid3X3, List, MapPin } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { PropertyCard, PropertyCardSkeleton } from "@/components/shared/property-card";
import { Button } from "@/components/ui/button";
import PropertyFilters from "./property-filters";

export const metadata: Metadata = {
  title: "Luxury Properties for Sale & Rent",
  description:
    "Browse our exclusive collection of luxury properties in Costa del Sol. Villas, apartments, penthouses, and more in Marbella, Puerto Banús, and surrounding areas.",
  openGraph: {
    title: "Luxury Properties for Sale & Rent | Ambaum Estates",
    description:
      "Browse our exclusive collection of luxury properties in Costa del Sol.",
  },
};

// Mock property data
const mockProperties = [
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
  {
    id: "4",
    slug: "beachfront-villa-marbella",
    title: "Beachfront Villa with Private Pool",
    price: 8500000,
    bedrooms: 6,
    bathrooms: 7,
    builtSize: 850,
    propertyType: "Villa",
    status: "ACTIVE",
    exclusive: true,
    images: [{ url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80", alt: "Beachfront villa" }],
    area: { name: "Marbella", slug: "marbella" },
  },
  {
    id: "5",
    slug: "townhouse-estepona",
    title: "Charming Townhouse Near Beach",
    price: 595000,
    bedrooms: 3,
    bathrooms: 2,
    builtSize: 180,
    propertyType: "Townhouse",
    status: "ACTIVE",
    newListing: true,
    images: [{ url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", alt: "Townhouse" }],
    area: { name: "Estepona", slug: "estepona" },
  },
  {
    id: "6",
    slug: "sierra-blanca-mansion",
    title: "Exclusive Mansion in Sierra Blanca",
    price: 12500000,
    bedrooms: 8,
    bathrooms: 10,
    builtSize: 1200,
    propertyType: "Villa",
    status: "ACTIVE",
    featured: true,
    exclusive: true,
    images: [{ url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", alt: "Mansion" }],
    area: { name: "Sierra Blanca", slug: "sierra-blanca" },
  },
];

interface SearchParams {
  type?: string;
  area?: string;
  propertyType?: string;
  priceMin?: string;
  priceMax?: string;
  beds?: string;
  baths?: string;
  featured?: string;
  new?: string;
  page?: string;
  sort?: string;
  view?: string;
}

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const currentView = params.view || "grid";
  const currentSort = params.sort || "featured";

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream">
        {/* Page Header */}
        <section className="bg-navy py-16 lg:py-20">
          <div className="container-wide">
            <div className="max-w-3xl">
              <nav className="flex items-center gap-2 text-sm text-white/60 mb-4">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>/</span>
                <span className="text-white">Properties</span>
              </nav>
              <h1 className="font-display text-4xl lg:text-5xl text-white mb-4">
                Luxury Properties
              </h1>
              <p className="text-xl text-white/80">
                Discover exceptional homes in the Costa del Sol, from contemporary villas
                to stunning penthouses with breathtaking views.
              </p>
            </div>
          </div>
        </section>

        {/* Filters and Results */}
        <section className="py-8">
          <div className="container-wide">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="lg:w-80 shrink-0">
                <Suspense fallback={<div className="skeleton h-96 rounded-xl" />}>
                  <PropertyFilters />
                </Suspense>
              </aside>

              {/* Results */}
              <div className="flex-1">
                {/* Results Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-slate">
                      Showing <span className="font-semibold text-navy">{mockProperties.length}</span> properties
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* Sort */}
                    <select
                      className="px-4 py-2 rounded-lg border border-sand-300 bg-white text-charcoal text-sm focus:outline-none focus:border-navy"
                      defaultValue={currentSort}
                    >
                      <option value="featured">Featured</option>
                      <option value="price_asc">Price: Low to High</option>
                      <option value="price_desc">Price: High to Low</option>
                      <option value="newest">Newest First</option>
                    </select>

                    {/* View Toggle */}
                    <div className="flex items-center gap-1 p-1 bg-sand-200 rounded-lg">
                      <Link
                        href={{ query: { ...params, view: "grid" } }}
                        className={`p-2 rounded ${
                          currentView === "grid"
                            ? "bg-white text-navy shadow-soft"
                            : "text-slate hover:text-navy"
                        }`}
                      >
                        <Grid3X3 size={18} />
                      </Link>
                      <Link
                        href={{ query: { ...params, view: "list" } }}
                        className={`p-2 rounded ${
                          currentView === "list"
                            ? "bg-white text-navy shadow-soft"
                            : "text-slate hover:text-navy"
                        }`}
                      >
                        <List size={18} />
                      </Link>
                      <Link
                        href={{ query: { ...params, view: "map" } }}
                        className={`p-2 rounded ${
                          currentView === "map"
                            ? "bg-white text-navy shadow-soft"
                            : "text-slate hover:text-navy"
                        }`}
                      >
                        <MapPin size={18} />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Property Grid */}
                <Suspense
                  fallback={
                    <div className="grid md:grid-cols-2 gap-6">
                      {[...Array(6)].map((_, i) => (
                        <PropertyCardSkeleton key={i} />
                      ))}
                    </div>
                  }
                >
                  <div
                    className={
                      currentView === "list"
                        ? "space-y-6"
                        : "grid md:grid-cols-2 gap-6"
                    }
                  >
                    {mockProperties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        variant={currentView === "list" ? "featured" : "default"}
                      />
                    ))}
                  </div>
                </Suspense>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-12">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="default" size="sm">
                    1
                  </Button>
                  <Button variant="ghost" size="sm">
                    2
                  </Button>
                  <Button variant="ghost" size="sm">
                    3
                  </Button>
                  <span className="px-2 text-slate">...</span>
                  <Button variant="ghost" size="sm">
                    12
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
