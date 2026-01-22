/**
 * Formatting utilities for Ambaum Estates
 */

/**
 * Format price with European number formatting and currency symbol
 */
export function formatPrice(
  price: number | string,
  options: {
    currency?: string;
    locale?: string;
    showDecimals?: boolean;
    compact?: boolean;
  } = {}
): string {
  const {
    currency = "EUR",
    locale = "de-DE", // European formatting with dots as thousands separator
    showDecimals = false,
    compact = false,
  } = options;

  const numericPrice = typeof price === "string" ? parseFloat(price) : price;

  if (isNaN(numericPrice)) return "Price on Request";

  if (compact && numericPrice >= 1000000) {
    const millions = numericPrice / 1000000;
    return `€${millions.toFixed(1)}M`;
  }

  if (compact && numericPrice >= 1000) {
    const thousands = numericPrice / 1000;
    return `€${thousands.toFixed(0)}K`;
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(numericPrice);
}

/**
 * Format area in square meters
 */
export function formatArea(sqm: number | null | undefined): string {
  if (!sqm) return "-";
  return `${sqm.toLocaleString("de-DE")} m²`;
}

/**
 * Format date with localization support
 */
export function formatDate(
  date: Date | string,
  options: {
    locale?: string;
    format?: "short" | "medium" | "long" | "full";
    includeTime?: boolean;
  } = {}
): string {
  const { locale = "en-GB", format = "medium", includeTime = false } = options;

  const dateObj = typeof date === "string" ? new Date(date) : date;

  const dateFormats: Record<string, Intl.DateTimeFormatOptions> = {
    short: { day: "numeric", month: "short", year: "numeric" },
    medium: { day: "numeric", month: "long", year: "numeric" },
    long: { weekday: "long", day: "numeric", month: "long", year: "numeric" },
    full: {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  };

  const dateOptions: Intl.DateTimeFormatOptions = { ...dateFormats[format] };

  if (includeTime) {
    dateOptions.hour = "2-digit";
    dateOptions.minute = "2-digit";
  }

  return new Intl.DateTimeFormat(locale, dateOptions).format(dateObj);
}

/**
 * Format relative time (e.g., "2 days ago", "in 3 weeks")
 */
export function formatRelativeTime(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  const intervals = [
    { label: "year", seconds: 31536000 },
    { label: "month", seconds: 2592000 },
    { label: "week", seconds: 604800 },
    { label: "day", seconds: 86400 },
    { label: "hour", seconds: 3600 },
    { label: "minute", seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(Math.abs(diffInSeconds) / interval.seconds);
    if (count >= 1) {
      const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
      return rtf.format(diffInSeconds < 0 ? count : -count, interval.label as Intl.RelativeTimeFormatUnit);
    }
  }

  return "just now";
}

/**
 * Format property reference number
 */
export function formatReference(reference: string): string {
  return reference.startsWith("AE-") ? reference : `AE-${reference}`;
}

/**
 * Format phone number for display
 */
export function formatPhoneNumber(phone: string): string {
  // Remove all non-numeric characters except +
  const cleaned = phone.replace(/[^\d+]/g, "");

  // Spanish phone format
  if (cleaned.startsWith("+34") || cleaned.startsWith("34")) {
    const number = cleaned.replace(/^\+?34/, "");
    return `+34 ${number.slice(0, 3)} ${number.slice(3, 6)} ${number.slice(6)}`;
  }

  // Dutch phone format
  if (cleaned.startsWith("+31") || cleaned.startsWith("31")) {
    const number = cleaned.replace(/^\+?31/, "");
    return `+31 ${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
  }

  // Default: return with spaces every 3 digits
  return cleaned;
}

/**
 * Format bedrooms/bathrooms count
 */
export function formatRooms(count: number, type: "bedroom" | "bathroom"): string {
  if (count === 0) return type === "bedroom" ? "Studio" : "0 Baths";
  const label = type === "bedroom" ? "Bed" : "Bath";
  return `${count} ${label}${count > 1 ? "s" : ""}`;
}

/**
 * Format energy rating with color
 */
export function formatEnergyRating(rating: string | null): {
  label: string;
  color: string;
} {
  const ratings: Record<string, { label: string; color: string }> = {
    A: { label: "A", color: "#00a651" },
    B: { label: "B", color: "#50b848" },
    C: { label: "C", color: "#bdd62e" },
    D: { label: "D", color: "#fff200" },
    E: { label: "E", color: "#fdb913" },
    F: { label: "F", color: "#f37021" },
    G: { label: "G", color: "#ed1c24" },
  };

  return ratings[rating?.toUpperCase() || ""] || { label: "-", color: "#999" };
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
}

/**
 * Format property type for display
 */
export function formatPropertyType(type: string): string {
  const types: Record<string, string> = {
    VILLA: "Villa",
    APARTMENT: "Apartment",
    PENTHOUSE: "Penthouse",
    TOWNHOUSE: "Townhouse",
    DUPLEX: "Duplex",
    PLOT: "Plot",
    COMMERCIAL: "Commercial",
    FINCA: "Finca",
    CORTIJO: "Cortijo",
    BUNGALOW: "Bungalow",
  };
  return types[type] || type;
}

/**
 * Format property status for display
 */
export function formatPropertyStatus(status: string): {
  label: string;
  variant: "default" | "success" | "warning" | "error";
} {
  const statuses: Record<string, { label: string; variant: "default" | "success" | "warning" | "error" }> = {
    DRAFT: { label: "Draft", variant: "default" },
    ACTIVE: { label: "Available", variant: "success" },
    UNDER_OFFER: { label: "Under Offer", variant: "warning" },
    RESERVED: { label: "Reserved", variant: "warning" },
    SOLD: { label: "Sold", variant: "error" },
    RENTED: { label: "Rented", variant: "error" },
    OFF_MARKET: { label: "Off Market", variant: "default" },
    ARCHIVED: { label: "Archived", variant: "default" },
  };
  return statuses[status] || { label: status, variant: "default" };
}

/**
 * Generate initials from a name
 */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
