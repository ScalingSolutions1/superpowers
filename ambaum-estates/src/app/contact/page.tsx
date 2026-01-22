import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CalendarDays,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Button } from "@/components/ui/button";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Ambaum Estates. Book a consultation, schedule a viewing, or ask us anything about Costa del Sol real estate.",
  openGraph: {
    title: "Contact Us | Ambaum Estates",
    description:
      "Get in touch with Ambaum Estates. Book a consultation or schedule a viewing.",
  },
};

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "+34 XXX XXX XXX",
    link: "tel:+34XXXXXXXXX",
    description: "Available Mon-Fri, 9am-6pm",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    details: "+34 XXX XXX XXX",
    link: "https://wa.me/34XXXXXXXXX",
    description: "Quick responses during office hours",
  },
  {
    icon: Mail,
    title: "Email",
    details: "info@ambaumestates.com",
    link: "mailto:info@ambaumestates.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Office",
    details: "Marbella, Costa del Sol",
    link: "https://maps.google.com",
    description: "By appointment only",
  },
];

const officeHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "10:00 AM - 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream">
        {/* Hero */}
        <section className="bg-navy py-16 lg:py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="container-wide relative z-10">
            <div className="max-w-3xl">
              <nav className="flex items-center gap-2 text-sm text-white/60 mb-4">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>/</span>
                <span className="text-white">Contact</span>
              </nav>
              <h1 className="font-display text-4xl lg:text-5xl text-white mb-4">
                Get in Touch
              </h1>
              <p className="text-xl text-white/80">
                Whether you're ready to buy, sell, or just exploring options, we're
                here to help you every step of the way.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <div className="lg:col-span-1">
                <h2 className="font-display text-2xl text-navy mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6 mb-8">
                  {contactInfo.map((info) => (
                    <a
                      key={info.title}
                      href={info.link}
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-start gap-4 p-4 rounded-xl bg-white shadow-soft hover:shadow-soft-md transition-shadow"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                        <info.icon size={24} className="text-gold" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy">{info.title}</h3>
                        <p className="text-charcoal">{info.details}</p>
                        <p className="text-sm text-slate">{info.description}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Office Hours */}
                <div className="bg-white rounded-xl shadow-soft p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={20} className="text-gold" />
                    <h3 className="font-semibold text-navy">Office Hours</h3>
                  </div>
                  <div className="space-y-2">
                    {officeHours.map((schedule) => (
                      <div
                        key={schedule.day}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-slate">{schedule.day}</span>
                        <span className="text-charcoal font-medium">
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div className="mt-6 p-6 bg-sand-100 rounded-xl">
                  <h3 className="font-semibold text-navy mb-3">
                    We Speak Your Language
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {["English", "Dutch", "German", "Spanish"].map((lang) => (
                      <span
                        key={lang}
                        className="px-3 py-1 bg-white rounded-full text-sm text-charcoal"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-soft p-6 lg:p-10">
                  <h2 className="font-display text-2xl text-navy mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-slate mb-8">
                    Fill out the form below and we'll get back to you as soon as
                    possible.
                  </p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 bg-sand-200">
          <div className="container-wide">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-display text-3xl text-navy mb-4">
                Visit Our Office
              </h2>
              <p className="text-slate">
                Located in the heart of Marbella, our office is the perfect place
                to discuss your property needs over a coffee.
              </p>
            </div>

            <div className="relative h-96 rounded-xl overflow-hidden shadow-soft-lg">
              {/* Placeholder for Google Maps */}
              <div className="absolute inset-0 bg-sand-300 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-navy/30 mx-auto mb-4" />
                  <p className="text-slate">
                    Interactive map will be displayed here
                  </p>
                  <Button variant="outline" className="mt-4" asChild>
                    <a
                      href="https://maps.google.com/?q=Marbella,Spain"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-navy">
          <div className="container-wide text-center">
            <h2 className="font-display text-3xl text-white mb-4">
              Prefer to Book a Call?
            </h2>
            <p className="text-white/80 max-w-xl mx-auto mb-8">
              Schedule a consultation at a time that suits you. We'll discuss
              your requirements and how we can help you find your perfect
              property.
            </p>
            <Button variant="secondary" size="lg">
              <CalendarDays size={18} />
              Schedule a Consultation
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
