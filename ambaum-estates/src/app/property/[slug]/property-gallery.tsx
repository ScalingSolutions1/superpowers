"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand, Grid3X3 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyGalleryProps {
  images: {
    id: string;
    url: string;
    alt?: string | null;
  }[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goToNext();
    if (e.key === "ArrowLeft") goToPrev();
    if (e.key === "Escape") closeLightbox();
  };

  if (images.length === 0) {
    return (
      <div className="aspect-[21/9] bg-sand-200 flex items-center justify-center">
        <p className="text-slate">No images available</p>
      </div>
    );
  }

  return (
    <>
      {/* Gallery Grid */}
      <div className="relative">
        {/* Desktop: Masonry-like grid */}
        <div className="hidden md:grid md:grid-cols-4 md:grid-rows-2 gap-2 h-[500px] lg:h-[600px]">
          {/* Main large image */}
          <div
            className="col-span-2 row-span-2 relative cursor-pointer group"
            onClick={() => openLightbox(0)}
          >
            <Image
              src={images[0].url}
              alt={images[0].alt || title}
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <Expand
                size={32}
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Secondary images */}
          {images.slice(1, 5).map((image, index) => (
            <div
              key={image.id}
              className="relative cursor-pointer group"
              onClick={() => openLightbox(index + 1)}
            >
              <Image
                src={image.url}
                alt={image.alt || `${title} - Image ${index + 2}`}
                fill
                className="object-cover"
                sizes="25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <Expand
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              {/* Show remaining count on last visible image */}
              {index === 3 && images.length > 5 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white text-xl font-semibold">
                    +{images.length - 5} photos
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile: Single image with gallery button */}
        <div className="md:hidden relative aspect-[4/3]">
          <Image
            src={images[0].url}
            alt={images[0].alt || title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <button
            onClick={() => openLightbox(0)}
            className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur rounded-lg text-navy font-medium text-sm shadow-lg"
          >
            <Grid3X3 size={16} />
            View all {images.length} photos
          </button>
        </div>

        {/* View All Button (Desktop) */}
        <button
          onClick={() => openLightbox(0)}
          className="hidden md:flex absolute bottom-4 right-4 items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur rounded-lg text-navy font-medium text-sm shadow-lg hover:bg-white transition-colors"
        >
          <Grid3X3 size={16} />
          View all {images.length} photos
        </button>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              aria-label="Close gallery"
            >
              <X size={24} />
            </button>

            {/* Image counter */}
            <div className="absolute top-4 left-4 z-10 px-4 py-2 bg-white/10 backdrop-blur rounded-lg text-white text-sm">
              {currentIndex + 1} / {images.length}
            </div>

            {/* Main image */}
            <div className="relative h-full flex items-center justify-center p-4 md:p-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={images[currentIndex].url}
                    alt={images[currentIndex].alt || `${title} - Image ${currentIndex + 1}`}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={goToPrev}
                    className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button
                    onClick={goToNext}
                    className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight size={32} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-full px-4 py-2 bg-black/50 backdrop-blur rounded-lg">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setCurrentIndex(index)}
                  className={cn(
                    "relative w-16 h-12 rounded overflow-hidden shrink-0 transition-all",
                    index === currentIndex
                      ? "ring-2 ring-white"
                      : "opacity-50 hover:opacity-100"
                  )}
                >
                  <Image
                    src={image.url}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
