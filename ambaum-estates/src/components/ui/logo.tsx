"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "default" | "white" | "icon";
  size?: "sm" | "md" | "lg";
  className?: string;
  showText?: boolean;
}

export function Logo({
  variant = "default",
  size = "md",
  className,
  showText = true,
}: LogoProps) {
  const sizes = {
    sm: { width: 120, height: 40, iconSize: 32 },
    md: { width: 160, height: 53, iconSize: 44 },
    lg: { width: 200, height: 67, iconSize: 56 },
  };

  const { width, height, iconSize } = sizes[size];

  // SVG Logo with palm tree integrated into the "A"
  const LogoSVG = () => (
    <svg
      viewBox="0 0 300 100"
      className={cn(
        "transition-colors duration-300",
        variant === "white" ? "text-white" : "text-navy"
      )}
      style={{ width, height }}
    >
      {/* Palm Tree integrated with A */}
      <g transform="translate(0, 10)">
        {/* Palm trunk (forms left side of A) */}
        <path
          d="M25 80 L35 25 L40 25 L30 80 Z"
          fill="currentColor"
        />
        {/* Palm fronds */}
        <g fill="#c9a227">
          {/* Center frond */}
          <path d="M37 25 Q45 5 55 8 Q45 15 37 25" />
          {/* Left fronds */}
          <path d="M35 28 Q20 15 10 20 Q22 22 35 28" />
          <path d="M34 30 Q15 25 8 35 Q20 30 34 30" />
          {/* Right fronds */}
          <path d="M40 28 Q55 15 65 20 Q53 22 40 28" />
          <path d="M41 30 Q60 25 67 35 Q55 30 41 30" />
        </g>
        {/* A crossbar */}
        <rect x="20" y="50" width="30" height="6" fill="currentColor" />
        {/* A right side */}
        <path
          d="M35 25 L45 25 L55 80 L45 80 Z"
          fill="currentColor"
        />
      </g>

      {showText && (
        <>
          {/* MBAUM */}
          <text
            x="65"
            y="55"
            fontFamily="var(--font-playfair), Georgia, serif"
            fontSize="28"
            fontWeight="500"
            fill="currentColor"
            letterSpacing="3"
          >
            MBAUM
          </text>

          {/* ESTATES */}
          <text
            x="65"
            y="80"
            fontFamily="var(--font-montserrat), sans-serif"
            fontSize="16"
            fontWeight="500"
            fill="currentColor"
            letterSpacing="8"
          >
            ESTATES
          </text>
        </>
      )}
    </svg>
  );

  // Icon-only version (just the A with palm)
  const LogoIcon = () => (
    <svg
      viewBox="0 0 60 80"
      className={cn(
        "transition-colors duration-300",
        variant === "white" ? "text-white" : "text-navy"
      )}
      style={{ width: iconSize, height: iconSize * 1.33 }}
    >
      <g transform="translate(5, 5)">
        {/* Palm trunk */}
        <path
          d="M20 70 L27 15 L33 15 L26 70 Z"
          fill="currentColor"
        />
        {/* Palm fronds */}
        <g fill="#c9a227">
          <path d="M30 15 Q38 0 48 3 Q38 10 30 15" />
          <path d="M28 18 Q13 8 3 13 Q15 15 28 18" />
          <path d="M27 20 Q8 15 2 25 Q14 20 27 20" />
          <path d="M33 18 Q48 8 58 13 Q46 15 33 18" />
          <path d="M34 20 Q53 15 59 25 Q47 20 34 20" />
        </g>
        {/* A crossbar */}
        <rect x="15" y="42" width="25" height="5" fill="currentColor" />
        {/* A right side */}
        <path
          d="M27 15 L38 15 L50 70 L40 70 Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );

  return (
    <Link
      href="/"
      className={cn(
        "flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 rounded",
        className
      )}
    >
      {variant === "icon" ? <LogoIcon /> : <LogoSVG />}
    </Link>
  );
}

// Text-based logo alternative (for when SVG doesn't load)
export function LogoText({
  variant = "default",
  className,
}: {
  variant?: "default" | "white";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "flex flex-col items-start focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 rounded",
        className
      )}
    >
      <span
        className={cn(
          "font-display text-2xl font-medium tracking-wider",
          variant === "white" ? "text-white" : "text-navy"
        )}
      >
        <span className="text-gold">A</span>MBAUM
      </span>
      <span
        className={cn(
          "font-accent text-xs font-medium tracking-[0.3em] uppercase",
          variant === "white" ? "text-white/80" : "text-navy/80"
        )}
      >
        ESTATES
      </span>
    </Link>
  );
}
