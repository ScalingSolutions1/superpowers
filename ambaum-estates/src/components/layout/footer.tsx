"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ArrowRight,
} from "lucide-react";
import { LogoText } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const footerLinks = {
  properties: {
    title: "Properties",
    links: [
      { label: "For Sale", href: "/properties?type=sale" },
      { label: "For Rent", href: "/properties?type=rent" },
      { label: "New Listings", href: "/properties?new=true" },
      { label: "Exclusive Listings", href: "/properties?exclusive=true" },
      { label: "Investment Properties", href: "/properties?lifestyle=investment" },
    ],
  },
  areas: {
    title: "Areas",
    links: [
      { label: "Marbella", href: "/areas/marbella" },
      { label: "Golden Mile", href: "/areas/golden-mile" },
      { label: "Puerto Banús", href: "/areas/puerto-banus" },
      { label: "Nueva Andalucía", href: "/areas/nueva-andalucia" },
      { label: "Benahavís", href: "/areas/benahavis" },
      { label: "Estepona", href: "/areas/estepona" },
    ],
  },
  services: {
    title: "Services",
    links: [
      { label: "Buying Guide", href: "/services/buying" },
      { label: "Selling Your Property", href: "/services/selling" },
      { label: "Rental Services", href: "/services/rentals" },
      { label: "Investment Advisory", href: "/services/investment" },
      { label: "Property Management", href: "/services/management" },
      { label: "Concierge Services", href: "/services/concierge" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/about#team" },
      { label: "Journal", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
};

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/ambaumestates", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com/ambaumestates", label: "Facebook" },
  { icon: Linkedin, href: "https://linkedin.com/company/ambaumestates", label: "LinkedIn" },
  { icon: Youtube, href: "https://youtube.com/@ambaumestates", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container-wide py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <h3 className="font-display text-2xl lg:text-3xl mb-3">
                Stay Updated
              </h3>
              <p className="text-white/70 max-w-md">
                Subscribe to our newsletter for exclusive property listings,
                market insights, and lifestyle content from the Costa del Sol.
              </p>
            </div>
            <div>
              <form className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-gold transition-colors"
                />
                <Button variant="secondary" className="shrink-0">
                  Subscribe
                  <ArrowRight size={16} />
                </Button>
              </form>
              <p className="mt-3 text-xs text-white/50">
                By subscribing, you agree to our Privacy Policy. We respect your
                privacy and will never spam you.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Logo & Contact */}
          <div className="col-span-2">
            <LogoText variant="white" className="mb-6" />
            <p className="text-white/70 text-sm mb-6 max-w-xs">
              Dutch Standards, Mediterranean Living. Your trusted partner for
              luxury real estate in the Costa del Sol.
            </p>
            <div className="space-y-3 text-sm">
              <a
                href="tel:+34XXXXXXXXX"
                className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors"
              >
                <Phone size={16} />
                <span>+34 XXX XXX XXX</span>
              </a>
              <a
                href="mailto:info@ambaumestates.com"
                className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors"
              >
                <Mail size={16} />
                <span>info@ambaumestates.com</span>
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin size={16} className="shrink-0 mt-0.5" />
                <span>
                  Marbella, Costa del Sol
                  <br />
                  Málaga, Spain
                </span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-accent text-sm font-semibold uppercase tracking-wider mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="text-sm text-white/50">
              <p>
                &copy; {new Date().getFullYear()} Ambaum Estates. All rights
                reserved.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-gold hover:text-navy transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm text-white/50">
              <Link href="/privacy" className="hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gold transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-gold transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
