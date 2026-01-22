/**
 * Ambaum Estates - Type Definitions
 */

// Enum types (to be replaced by Prisma exports when database is connected)
export type PropertyType =
  | "VILLA"
  | "APARTMENT"
  | "PENTHOUSE"
  | "TOWNHOUSE"
  | "DUPLEX"
  | "PLOT"
  | "COMMERCIAL"
  | "FINCA"
  | "CORTIJO"
  | "BUNGALOW";

export type PropertyStatus =
  | "DRAFT"
  | "ACTIVE"
  | "UNDER_OFFER"
  | "RESERVED"
  | "SOLD"
  | "RENTED"
  | "OFF_MARKET"
  | "ARCHIVED";

export type ListingType = "SALE" | "RENT" | "BOTH";

export type RentalPeriod = "LONG_TERM" | "SHORT_TERM" | "BOTH";

export type Region = "COSTA_DEL_SOL" | "COSTA_BLANCA" | "BALEARIC_ISLANDS" | "CANARY_ISLANDS";

export type Orientation = "NORTH" | "SOUTH" | "EAST" | "WEST" | "NORTHEAST" | "NORTHWEST" | "SOUTHEAST" | "SOUTHWEST";

export type VideoProvider = "YOUTUBE" | "VIMEO" | "MATTERPORT" | "SELF_HOSTED";

export type BrochureType = "FULL" | "SUMMARY" | "FLOORPLAN" | "PRICE_LIST" | "INVESTMENT" | "RENTAL";

export type FeatureCategory =
  | "INTERIOR"
  | "EXTERIOR"
  | "VIEWS"
  | "SECURITY"
  | "CLIMATE"
  | "KITCHEN"
  | "BATHROOM"
  | "PARKING"
  | "POOL"
  | "GARDEN"
  | "TECHNOLOGY"
  | "COMMUNITY"
  | "ACCESSIBILITY"
  | "OTHER";

export type UserRole = "SUPER_ADMIN" | "ADMIN" | "AGENT" | "VIEWER";

export type InquiryStatus = "NEW" | "IN_PROGRESS" | "QUALIFIED" | "CLOSED_WON" | "CLOSED_LOST";

export type InquiryType = "GENERAL" | "VIEWING" | "VALUATION" | "RENTAL" | "INVESTMENT" | "CALLBACK";

export type PreferredContact = "EMAIL" | "PHONE" | "WHATSAPP";

export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type ViewingStatus = "SCHEDULED" | "CONFIRMED" | "COMPLETED" | "CANCELLED" | "NO_SHOW";

export type BlogCategory = "MARKET_REPORT" | "LIFESTYLE" | "AREA_GUIDE" | "INVESTMENT" | "NEWS" | "ADVICE";

export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type AlertFrequency = "DAILY" | "WEEKLY" | "MONTHLY";

// Extended Property type with relations
export interface PropertyWithRelations {
  id: string;
  reference: string;
  title: string;
  titleNl: string | null;
  titleDe: string | null;
  titleEs: string | null;
  description: string;
  descriptionNl: string | null;
  descriptionDe: string | null;
  descriptionEs: string | null;
  propertyType: string;
  status: string;
  listingType: string;
  price: number;
  priceOnRequest: boolean;
  rentalPrice: number | null;
  rentalPeriod: string | null;
  priceReduced: boolean;
  previousPrice: number | null;
  bedrooms: number;
  bathrooms: number;
  builtSize: number;
  plotSize: number | null;
  terraceSize: number | null;
  floors: number | null;
  garageSpaces: number | null;
  yearBuilt: number | null;
  yearRenovated: number | null;
  energyRating: string | null;
  orientation: string | null;
  address: string | null;
  areaId: string;
  urbanization: string | null;
  latitude: number | null;
  longitude: number | null;
  hideExactLocation: boolean;
  virtualTourUrl: string | null;
  slug: string;
  metaTitle: string | null;
  metaDescription: string | null;
  featured: boolean;
  exclusive: boolean;
  newListing: boolean;
  hotProperty: boolean;
  commissionRate: number | null;
  sourceAgency: string | null;
  mlsId: string | null;
  agentId: string | null;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
  // Relations
  area: {
    id: string;
    name: string;
    slug: string;
    region: string;
  };
  images: PropertyImage[];
  videos: PropertyVideo[];
  floorplans: PropertyFloorplan[];
  brochures: PropertyBrochure[];
  features: PropertyFeatureItem[];
  lifestyleTags: PropertyLifestyleTagItem[];
  agent: PropertyAgent | null;
}

export interface PropertyImage {
  id: string;
  url: string;
  thumbnailUrl: string | null;
  blurDataUrl: string | null;
  alt: string | null;
  caption: string | null;
  order: number;
  isPrimary: boolean;
  width: number | null;
  height: number | null;
}

export interface PropertyVideo {
  id: string;
  url: string;
  provider: string;
  thumbnailUrl: string | null;
  title: string | null;
  duration: number | null;
  order: number;
  isPrimary: boolean;
}

export interface PropertyFloorplan {
  id: string;
  url: string;
  thumbnailUrl: string | null;
  name: string | null;
  floor: number | null;
  order: number;
}

export interface PropertyBrochure {
  id: string;
  url: string;
  filename: string;
  filesize: number;
  type: string;
  language: string;
  isPublic: boolean;
}

export interface PropertyFeatureItem {
  featureId: string;
  value: string | null;
  feature: {
    id: string;
    name: string;
    nameNl: string | null;
    nameDe: string | null;
    nameEs: string | null;
    icon: string | null;
    category: string;
  };
}

export interface PropertyLifestyleTagItem {
  lifestyleTagId: string;
  lifestyleTag: {
    id: string;
    name: string;
    nameNl: string | null;
    nameDe: string | null;
    nameEs: string | null;
    slug: string;
    icon: string | null;
    color: string | null;
  };
}

export interface PropertyAgent {
  id: string;
  name: string;
  firstName: string | null;
  lastName: string | null;
  photo: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string;
  languages: string[];
  title: string | null;
}

// Search and Filter types
export interface PropertyFilters {
  listingType?: "SALE" | "RENT" | "BOTH";
  propertyTypes?: string[];
  areas?: string[];
  priceMin?: number;
  priceMax?: number;
  bedroomsMin?: number;
  bedroomsMax?: number;
  bathroomsMin?: number;
  bathroomsMax?: number;
  builtSizeMin?: number;
  builtSizeMax?: number;
  plotSizeMin?: number;
  plotSizeMax?: number;
  features?: string[];
  lifestyleTags?: string[];
  hasPool?: boolean;
  hasSeaView?: boolean;
  hasGolfView?: boolean;
  isFrontlineBeach?: boolean;
  isFeatured?: boolean;
  isExclusive?: boolean;
  isNew?: boolean;
  query?: string;
}

export interface PropertySearchParams extends PropertyFilters {
  page?: number;
  limit?: number;
  sortBy?: "price_asc" | "price_desc" | "newest" | "featured";
}

export interface PropertySearchResult {
  properties: PropertyWithRelations[];
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
}

// Inquiry Form types
export interface InquiryFormData {
  type: "GENERAL" | "VIEWING" | "VALUATION" | "RENTAL" | "INVESTMENT" | "CALLBACK";
  name: string;
  email: string;
  phone?: string;
  preferredContact: "EMAIL" | "PHONE" | "WHATSAPP";
  message: string;
  propertyId?: string;
  budget?: number;
  timeline?: string;
  privacyConsent: boolean;
}

// Newsletter Form types
export interface NewsletterFormData {
  email: string;
  name?: string;
  language?: string;
  interests?: string[];
  privacyConsent: boolean;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// SEO types
export interface SEOData {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  noIndex?: boolean;
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  icon?: string;
  badge?: string;
}

// Language types
export type SupportedLocale = "en" | "nl" | "de" | "es";

export interface LocalizedContent {
  en: string;
  nl?: string;
  de?: string;
  es?: string;
}

// Webhook types
export type WebhookEvent =
  | "property.created"
  | "property.updated"
  | "property.published"
  | "property.sold"
  | "property.rented"
  | "inquiry.created"
  | "inquiry.updated"
  | "viewing.scheduled"
  | "user.created"
  | "newsletter.subscribed";

export interface WebhookPayload {
  event: WebhookEvent;
  timestamp: string;
  data: Record<string, unknown>;
  signature: string;
}

// Area types
export interface AreaWithProperties {
  id: string;
  name: string;
  nameNl: string | null;
  nameDe: string | null;
  nameEs: string | null;
  slug: string;
  description: string | null;
  descriptionNl: string | null;
  descriptionDe: string | null;
  descriptionEs: string | null;
  shortDescription: string | null;
  region: string;
  coverImage: string | null;
  galleryImages: string[];
  amenities: string[];
  highlights: string[];
  priceRangeFrom: number | null;
  priceRangeTo: number | null;
  latitude: number | null;
  longitude: number | null;
  propertyCount: number;
  childAreas?: AreaWithProperties[];
}

// Team Member types
export interface TeamMember {
  id: string;
  name: string;
  firstName: string | null;
  lastName: string | null;
  title: string | null;
  photo: string | null;
  bio: string | null;
  bioNl: string | null;
  bioDe: string | null;
  bioEs: string | null;
  email: string;
  phone: string | null;
  whatsapp: string | null;
  languages: string[];
  propertyCount?: number;
}

// Blog types
export interface BlogPostWithAuthor {
  id: string;
  title: string;
  titleNl: string | null;
  titleDe: string | null;
  titleEs: string | null;
  slug: string;
  excerpt: string | null;
  excerptNl: string | null;
  excerptDe: string | null;
  excerptEs: string | null;
  content: string;
  contentNl: string | null;
  contentDe: string | null;
  contentEs: string | null;
  coverImage: string | null;
  category: string;
  tags: string[];
  readingTime: number | null;
  status: string;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  author: {
    id: string;
    name: string;
    photo: string | null;
  };
}

// Testimonial display type
export interface TestimonialDisplay {
  id: string;
  name: string;
  location: string | null;
  nationality: string | null;
  quote: string;
  quoteNl: string | null;
  quoteDe: string | null;
  quoteEs: string | null;
  photo: string | null;
  propertyType: string | null;
  purchaseYear: number | null;
  rating: number;
}
