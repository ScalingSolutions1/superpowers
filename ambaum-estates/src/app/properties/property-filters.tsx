"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  X,
  Home,
  Building2,
  Palmtree,
  Waves,
  Mountain,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const propertyTypes = [
  { value: "VILLA", label: "Villa", icon: Home },
  { value: "APARTMENT", label: "Apartment", icon: Building2 },
  { value: "PENTHOUSE", label: "Penthouse", icon: Building2 },
  { value: "TOWNHOUSE", label: "Townhouse", icon: Home },
  { value: "FINCA", label: "Finca", icon: Palmtree },
  { value: "PLOT", label: "Plot", icon: Mountain },
];

const areas = [
  { value: "marbella", label: "Marbella" },
  { value: "golden-mile", label: "Golden Mile" },
  { value: "puerto-banus", label: "Puerto Banús" },
  { value: "nueva-andalucia", label: "Nueva Andalucía" },
  { value: "sierra-blanca", label: "Sierra Blanca" },
  { value: "benahavis", label: "Benahavís" },
  { value: "estepona", label: "Estepona" },
  { value: "sotogrande", label: "Sotogrande" },
];

const priceRanges = [
  { min: 0, max: 500000, label: "Under €500K" },
  { min: 500000, max: 1000000, label: "€500K - €1M" },
  { min: 1000000, max: 2000000, label: "€1M - €2M" },
  { min: 2000000, max: 5000000, label: "€2M - €5M" },
  { min: 5000000, max: 10000000, label: "€5M - €10M" },
  { min: 10000000, max: null, label: "€10M+" },
];

const features = [
  { value: "pool", label: "Swimming Pool", icon: Waves },
  { value: "sea-view", label: "Sea Views" },
  { value: "golf-view", label: "Golf Views" },
  { value: "frontline-beach", label: "Frontline Beach" },
  { value: "garage", label: "Garage" },
  { value: "garden", label: "Private Garden" },
  { value: "security", label: "24h Security" },
  { value: "gym", label: "Gym" },
];

export default function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "type",
    "area",
    "price",
  ]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Get current filter values
  const currentType = searchParams.get("type") || "sale";
  const currentArea = searchParams.get("area")?.split(",") || [];
  const currentPropertyTypes = searchParams.get("propertyType")?.split(",") || [];
  const currentPriceMin = searchParams.get("priceMin") || "";
  const currentPriceMax = searchParams.get("priceMax") || "";
  const currentBeds = searchParams.get("beds") || "";
  const currentFeatures = searchParams.get("features")?.split(",") || [];

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const updateFilter = (key: string, value: string | string[]) => {
    const params = new URLSearchParams(searchParams.toString());
    if (Array.isArray(value)) {
      if (value.length > 0) {
        params.set(key, value.join(","));
      } else {
        params.delete(key);
      }
    } else if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page"); // Reset to page 1 on filter change
    router.push(`/properties?${params.toString()}`);
  };

  const clearAllFilters = () => {
    router.push("/properties");
  };

  const activeFilterCount =
    currentArea.length +
    currentPropertyTypes.length +
    (currentPriceMin || currentPriceMax ? 1 : 0) +
    (currentBeds ? 1 : 0) +
    currentFeatures.length;

  const FilterSection = ({
    title,
    id,
    children,
  }: {
    title: string;
    id: string;
    children: React.ReactNode;
  }) => {
    const isExpanded = expandedSections.includes(id);
    return (
      <div className="border-b border-sand-200 last:border-b-0">
        <button
          onClick={() => toggleSection(id)}
          className="w-full flex items-center justify-between py-4 text-left font-accent font-semibold text-navy"
        >
          {title}
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {isExpanded && <div className="pb-4">{children}</div>}
      </div>
    );
  };

  const FilterContent = () => (
    <>
      {/* Listing Type */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => updateFilter("type", "sale")}
          className={cn(
            "flex-1 py-2 px-4 rounded-lg font-accent text-sm font-medium transition-colors",
            currentType === "sale"
              ? "bg-navy text-white"
              : "bg-sand-200 text-charcoal hover:bg-sand-300"
          )}
        >
          For Sale
        </button>
        <button
          onClick={() => updateFilter("type", "rent")}
          className={cn(
            "flex-1 py-2 px-4 rounded-lg font-accent text-sm font-medium transition-colors",
            currentType === "rent"
              ? "bg-navy text-white"
              : "bg-sand-200 text-charcoal hover:bg-sand-300"
          )}
        >
          For Rent
        </button>
      </div>

      {/* Property Type */}
      <FilterSection title="Property Type" id="type">
        <div className="grid grid-cols-2 gap-2">
          {propertyTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => {
                const newTypes = currentPropertyTypes.includes(type.value)
                  ? currentPropertyTypes.filter((t) => t !== type.value)
                  : [...currentPropertyTypes, type.value];
                updateFilter("propertyType", newTypes);
              }}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors",
                currentPropertyTypes.includes(type.value)
                  ? "bg-navy text-white"
                  : "bg-sand-100 text-charcoal hover:bg-sand-200"
              )}
            >
              <type.icon size={16} />
              {type.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Area */}
      <FilterSection title="Location" id="area">
        <div className="space-y-2">
          {areas.map((area) => (
            <label
              key={area.value}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={currentArea.includes(area.value)}
                onChange={() => {
                  const newAreas = currentArea.includes(area.value)
                    ? currentArea.filter((a) => a !== area.value)
                    : [...currentArea, area.value];
                  updateFilter("area", newAreas);
                }}
                className="w-4 h-4 rounded border-sand-300 text-navy focus:ring-gold"
              />
              <span className="text-charcoal">{area.label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range" id="price">
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={currentPriceMin}
              onChange={(e) => updateFilter("priceMin", e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-sand-300 text-sm focus:outline-none focus:border-navy"
            />
            <span className="self-center text-slate">-</span>
            <input
              type="number"
              placeholder="Max"
              value={currentPriceMax}
              onChange={(e) => updateFilter("priceMax", e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-sand-300 text-sm focus:outline-none focus:border-navy"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {priceRanges.map((range) => (
              <button
                key={range.label}
                onClick={() => {
                  updateFilter("priceMin", range.min.toString());
                  if (range.max) {
                    updateFilter("priceMax", range.max.toString());
                  } else {
                    updateFilter("priceMax", "");
                  }
                }}
                className="px-3 py-1 text-xs rounded-full bg-sand-100 text-charcoal hover:bg-sand-200 transition-colors"
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </FilterSection>

      {/* Bedrooms */}
      <FilterSection title="Bedrooms" id="beds">
        <div className="flex gap-2">
          {["Any", "1+", "2+", "3+", "4+", "5+"].map((bed) => (
            <button
              key={bed}
              onClick={() =>
                updateFilter("beds", bed === "Any" ? "" : bed.replace("+", ""))
              }
              className={cn(
                "flex-1 py-2 rounded-lg text-sm font-medium transition-colors",
                (bed === "Any" && !currentBeds) ||
                  currentBeds === bed.replace("+", "")
                  ? "bg-navy text-white"
                  : "bg-sand-100 text-charcoal hover:bg-sand-200"
              )}
            >
              {bed}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Features */}
      <FilterSection title="Features" id="features">
        <div className="space-y-2">
          {features.map((feature) => (
            <label
              key={feature.value}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={currentFeatures.includes(feature.value)}
                onChange={() => {
                  const newFeatures = currentFeatures.includes(feature.value)
                    ? currentFeatures.filter((f) => f !== feature.value)
                    : [...currentFeatures, feature.value];
                  updateFilter("features", newFeatures);
                }}
                className="w-4 h-4 rounded border-sand-300 text-navy focus:ring-gold"
              />
              <span className="text-charcoal">{feature.label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Clear Filters */}
      {activeFilterCount > 0 && (
        <div className="pt-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={clearAllFilters}
          >
            <X size={16} />
            Clear All Filters ({activeFilterCount})
          </Button>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setIsMobileOpen(true)}
        >
          <SlidersHorizontal size={18} />
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-navy text-white text-xs rounded-full">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-full max-w-sm bg-white shadow-xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-sand-200 px-4 py-4 flex items-center justify-between">
              <h2 className="font-display text-xl text-navy">Filters</h2>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 hover:bg-sand-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-4">
              <FilterContent />
            </div>
            <div className="sticky bottom-0 bg-white border-t border-sand-200 p-4">
              <Button
                className="w-full"
                onClick={() => setIsMobileOpen(false)}
              >
                Show Results
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Filters */}
      <div className="hidden lg:block bg-white rounded-xl shadow-soft p-6">
        <h2 className="font-display text-xl text-navy mb-6">Search Filters</h2>
        <FilterContent />
      </div>
    </>
  );
}
