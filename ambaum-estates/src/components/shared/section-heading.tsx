"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center";
  variant?: "default" | "light";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  description,
  align = "center",
  variant = "default",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "max-w-3xl mb-12",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {subtitle && (
        <span
          className={cn(
            "inline-block font-accent text-sm font-semibold uppercase tracking-[0.2em] mb-4",
            variant === "light" ? "text-gold" : "text-gold"
          )}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl md:text-4xl lg:text-display-sm mb-4",
          variant === "light" ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {/* Gold accent line */}
      <div
        className={cn(
          "gold-accent mb-6",
          align === "center" && "mx-auto"
        )}
      />
      {description && (
        <p
          className={cn(
            "text-lg",
            variant === "light" ? "text-white/80" : "text-slate"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
