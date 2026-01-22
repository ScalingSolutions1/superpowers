"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bed, Bath, Square, MapPin, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice, formatArea } from "@/lib/utils/format";

interface PropertyCardProps {
  property: {
    id: string;
    slug: string;
    title: string;
    price: number;
    priceOnRequest?: boolean;
    bedrooms: number;
    bathrooms: number;
    builtSize: number;
    propertyType: string;
    status: string;
    featured?: boolean;
    exclusive?: boolean;
    newListing?: boolean;
    priceReduced?: boolean;
    images: { url: string; alt?: string | null }[];
    area: { name: string; slug: string };
  };
  variant?: "default" | "compact" | "featured";
  className?: string;
}

export function PropertyCard({
  property,
  variant = "default",
  className,
}: PropertyCardProps) {
  const primaryImage = property.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group bg-white rounded-xl overflow-hidden shadow-soft transition-all duration-300 hover:shadow-soft-lg hover:-translate-y-1",
        variant === "featured" && "lg:flex",
        className
      )}
    >
      {/* Image Container */}
      <Link
        href={`/property/${property.slug}`}
        className={cn(
          "relative block overflow-hidden",
          variant === "featured" ? "lg:w-1/2" : "aspect-[16/10]"
        )}
      >
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt || property.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-sand-200 flex items-center justify-center">
            <span className="text-slate">No image available</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {property.newListing && (
            <span className="badge badge-new">New</span>
          )}
          {property.featured && (
            <span className="badge badge-featured">Featured</span>
          )}
          {property.exclusive && (
            <span className="badge badge-exclusive">Exclusive</span>
          )}
          {property.priceReduced && (
            <span className="badge badge-reduced">Price Reduced</span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-charcoal hover:bg-white hover:text-error transition-colors"
          onClick={(e) => {
            e.preventDefault();
            // TODO: Add to favorites logic
          }}
        >
          <Heart size={18} />
        </button>

        {/* Property Type Tag */}
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 bg-navy/90 text-white text-xs font-accent uppercase tracking-wide rounded">
            {property.propertyType}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div
        className={cn(
          "p-5",
          variant === "featured" && "lg:w-1/2 lg:p-8 lg:flex lg:flex-col lg:justify-center"
        )}
      >
        {/* Location */}
        <div className="flex items-center gap-1.5 text-slate text-sm mb-2">
          <MapPin size={14} />
          <span>{property.area.name}</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg lg:text-xl text-navy mb-3 line-clamp-2">
          <Link
            href={`/property/${property.slug}`}
            className="hover:text-gold transition-colors"
          >
            {property.title}
          </Link>
        </h3>

        {/* Specs */}
        <div className="flex items-center gap-4 text-sm text-slate mb-4">
          <span className="flex items-center gap-1.5">
            <Bed size={16} />
            {property.bedrooms} {property.bedrooms === 1 ? "Bed" : "Beds"}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath size={16} />
            {property.bathrooms} {property.bathrooms === 1 ? "Bath" : "Baths"}
          </span>
          <span className="flex items-center gap-1.5">
            <Square size={16} />
            {formatArea(property.builtSize)}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="price-tag">
            {property.priceOnRequest
              ? "Price on Request"
              : formatPrice(property.price)}
          </span>
          <Link
            href={`/property/${property.slug}`}
            className="text-sm font-accent font-medium text-gold hover:text-navy transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

// Skeleton loader for property cards
export function PropertyCardSkeleton({
  variant = "default",
}: {
  variant?: "default" | "compact" | "featured";
}) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl overflow-hidden shadow-soft",
        variant === "featured" && "lg:flex"
      )}
    >
      <div
        className={cn(
          "skeleton",
          variant === "featured" ? "lg:w-1/2 aspect-[4/3]" : "aspect-[16/10]"
        )}
      />
      <div
        className={cn("p-5", variant === "featured" && "lg:w-1/2 lg:p-8")}
      >
        <div className="skeleton h-4 w-24 mb-2 rounded" />
        <div className="skeleton h-6 w-full mb-2 rounded" />
        <div className="skeleton h-6 w-3/4 mb-4 rounded" />
        <div className="flex gap-4 mb-4">
          <div className="skeleton h-4 w-16 rounded" />
          <div className="skeleton h-4 w-16 rounded" />
          <div className="skeleton h-4 w-20 rounded" />
        </div>
        <div className="skeleton h-6 w-32 rounded" />
      </div>
    </div>
  );
}
