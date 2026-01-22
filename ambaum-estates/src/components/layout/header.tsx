"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Globe,
  Search,
} from "lucide-react";
import { Logo, LogoText } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    label: "Properties",
    href: "/properties",
    children: [
      { label: "All Properties", href: "/properties" },
      { label: "For Sale", href: "/properties?type=sale" },
      { label: "For Rent", href: "/properties?type=rent" },
      { label: "New Listings", href: "/properties?new=true" },
      { label: "Featured", href: "/properties?featured=true" },
    ],
  },
  {
    label: "Areas",
    href: "/areas",
    children: [
      { label: "All Areas", href: "/areas" },
      { label: "Marbella", href: "/areas/marbella" },
      { label: "Golden Mile", href: "/areas/golden-mile" },
      { label: "Puerto Banús", href: "/areas/puerto-banus" },
      { label: "Nueva Andalucía", href: "/areas/nueva-andalucia" },
      { label: "Sierra Blanca", href: "/areas/sierra-blanca" },
      { label: "Benahavís", href: "/areas/benahavis" },
      { label: "Estepona", href: "/areas/estepona" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Buying", href: "/services/buying" },
      { label: "Selling", href: "/services/selling" },
      { label: "Rentals", href: "/services/rentals" },
      { label: "Investment", href: "/services/investment" },
      { label: "Property Management", href: "/services/management" },
      { label: "Concierge", href: "/services/concierge" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const languages = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "nl", label: "NL", flag: "🇳🇱" },
  { code: "de", label: "DE", flag: "🇩🇪" },
  { code: "es", label: "ES", flag: "🇪🇸" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [currentLang, setCurrentLang] = useState("en");
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Determine if we're on the homepage (for transparent header)
  const isHomepage = pathname === "/";

  return (
    <>
      {/* Top Bar */}
      <div
        className={cn(
          "hidden lg:block transition-all duration-300",
          isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-10 opacity-100",
          isHomepage && !isScrolled ? "bg-navy-800/80 text-white" : "bg-sand-200 text-charcoal"
        )}
      >
        <div className="container-wide h-full flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a
              href="tel:+34XXXXXXXXX"
              className="flex items-center gap-2 hover:text-gold transition-colors"
            >
              <Phone size={14} />
              <span>+34 XXX XXX XXX</span>
            </a>
            <a
              href="mailto:info@ambaumestates.com"
              className="flex items-center gap-2 hover:text-gold transition-colors"
            >
              <Mail size={14} />
              <span>info@ambaumestates.com</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} />
              <span>Marbella, Costa del Sol</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-gold transition-colors">
                <Globe size={14} />
                <span>{languages.find((l) => l.code === currentLang)?.flag}</span>
                <span className="uppercase">{currentLang}</span>
                <ChevronDown size={12} />
              </button>
              <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-lg shadow-soft-md py-2 min-w-[120px]">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setCurrentLang(lang.code)}
                      className={cn(
                        "w-full px-4 py-2 text-left flex items-center gap-2 hover:bg-sand-100 transition-colors",
                        currentLang === lang.code && "text-gold font-medium"
                      )}
                    >
                      <span>{lang.flag}</span>
                      <span className="uppercase">{lang.code}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-soft"
            : isHomepage
            ? "bg-transparent"
            : "bg-white"
        )}
      >
        <div className="container-wide">
          <nav className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <LogoText
              variant={isHomepage && !isScrolled ? "white" : "default"}
              className="relative z-10"
            />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 font-accent text-sm font-medium tracking-wide uppercase transition-colors py-2",
                      isHomepage && !isScrolled
                        ? "text-white hover:text-gold"
                        : "text-charcoal hover:text-gold",
                      pathname === item.href && "text-gold"
                    )}
                  >
                    {item.label}
                    {item.children && <ChevronDown size={14} />}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.children && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full pt-2"
                        >
                          <div className="bg-white rounded-xl shadow-soft-lg py-3 min-w-[220px]">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                  "block px-5 py-2.5 text-sm text-charcoal hover:bg-sand-100 hover:text-gold transition-colors",
                                  pathname === child.href && "text-gold font-medium"
                                )}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {/* Search Button */}
              <button
                className={cn(
                  "p-2 rounded-full transition-colors",
                  isHomepage && !isScrolled
                    ? "text-white hover:bg-white/10"
                    : "text-charcoal hover:bg-sand-100"
                )}
              >
                <Search size={20} />
              </button>

              {/* CTA Button (Desktop) */}
              <Button
                variant={isHomepage && !isScrolled ? "white" : "default"}
                size="sm"
                className="hidden lg:inline-flex"
                asChild
              >
                <Link href="/contact">Book Consultation</Link>
              </Button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  "lg:hidden p-2 rounded-lg transition-colors",
                  isHomepage && !isScrolled
                    ? "text-white hover:bg-white/10"
                    : "text-charcoal hover:bg-sand-100"
                )}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-40 bg-white shadow-soft-lg lg:hidden overflow-hidden"
          >
            <div className="container-wide py-6">
              <nav className="space-y-1">
                {navigation.map((item) => (
                  <div key={item.href}>
                    {item.children ? (
                      <div>
                        <button
                          onClick={() =>
                            setActiveDropdown(
                              activeDropdown === item.label ? null : item.label
                            )
                          }
                          className="w-full flex items-center justify-between py-3 px-4 rounded-lg font-accent text-sm font-medium tracking-wide uppercase text-charcoal hover:bg-sand-100"
                        >
                          {item.label}
                          <ChevronDown
                            size={16}
                            className={cn(
                              "transition-transform",
                              activeDropdown === item.label && "rotate-180"
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 space-y-1 py-2">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className="block py-2 px-4 text-sm text-slate hover:text-gold transition-colors"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className="block py-3 px-4 rounded-lg font-accent text-sm font-medium tracking-wide uppercase text-charcoal hover:bg-sand-100"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="mt-6 pt-6 border-t border-sand-200">
                <Button className="w-full" asChild>
                  <Link href="/contact">Book a Consultation</Link>
                </Button>
              </div>

              {/* Mobile Contact Info */}
              <div className="mt-6 space-y-3 text-sm text-slate">
                <a
                  href="tel:+34XXXXXXXXX"
                  className="flex items-center gap-2 hover:text-gold"
                >
                  <Phone size={16} />
                  <span>+34 XXX XXX XXX</span>
                </a>
                <a
                  href="mailto:info@ambaumestates.com"
                  className="flex items-center gap-2 hover:text-gold"
                >
                  <Mail size={16} />
                  <span>info@ambaumestates.com</span>
                </a>
              </div>

              {/* Mobile Language Selector */}
              <div className="mt-6 flex items-center gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setCurrentLang(lang.code)}
                    className={cn(
                      "px-3 py-1.5 rounded text-sm font-medium transition-colors",
                      currentLang === lang.code
                        ? "bg-navy text-white"
                        : "bg-sand-100 text-charcoal hover:bg-sand-200"
                    )}
                  >
                    {lang.flag} {lang.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
