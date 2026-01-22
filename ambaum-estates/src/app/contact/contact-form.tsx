"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  inquiryType: z.enum(["general", "viewing", "valuation", "investment", "other"]),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  preferredContact: z.enum(["email", "phone", "whatsapp"]),
  propertyReference: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "You must accept the privacy policy",
  }),
  marketingConsent: z.boolean().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const inquiryTypes = [
  { value: "general", label: "General Inquiry" },
  { value: "viewing", label: "Schedule a Viewing" },
  { value: "valuation", label: "Property Valuation" },
  { value: "investment", label: "Investment Advice" },
  { value: "other", label: "Other" },
];

const budgetRanges = [
  { value: "", label: "Select budget (optional)" },
  { value: "under-500k", label: "Under €500,000" },
  { value: "500k-1m", label: "€500,000 - €1,000,000" },
  { value: "1m-2m", label: "€1,000,000 - €2,000,000" },
  { value: "2m-5m", label: "€2,000,000 - €5,000,000" },
  { value: "5m-10m", label: "€5,000,000 - €10,000,000" },
  { value: "over-10m", label: "Over €10,000,000" },
];

export default function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      inquiryType: "general",
      preferredContact: "email",
      privacyConsent: false,
      marketingConsent: false,
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // TODO: Replace with actual API call
      console.log("Form submitted:", data);

      setSubmitStatus("success");
      reset();

      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-success" />
        </div>
        <h3 className="font-display text-2xl text-navy mb-2">Thank You!</h3>
        <p className="text-slate max-w-md mx-auto">
          Your message has been sent successfully. One of our team members will
          get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitStatus("idle")}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitStatus === "error" && (
        <div className="p-4 rounded-lg bg-error/10 border border-error/20 flex items-start gap-3">
          <AlertCircle className="text-error shrink-0 mt-0.5" size={20} />
          <div>
            <p className="font-medium text-error">Something went wrong</p>
            <p className="text-sm text-error/80">
              Please try again or contact us directly via phone or email.
            </p>
          </div>
        </div>
      )}

      {/* Inquiry Type */}
      <div>
        <label className="label">What can we help you with?</label>
        <div className="flex flex-wrap gap-2">
          {inquiryTypes.map((type) => (
            <label
              key={type.value}
              className={cn(
                "px-4 py-2 rounded-lg border cursor-pointer transition-colors",
                "hover:border-navy",
                errors.inquiryType ? "border-error" : "border-sand-300"
              )}
            >
              <input
                type="radio"
                value={type.value}
                {...register("inquiryType")}
                className="sr-only"
              />
              <span className="text-sm">{type.label}</span>
            </label>
          ))}
        </div>
        {errors.inquiryType && (
          <p className="text-sm text-error mt-1">{errors.inquiryType.message}</p>
        )}
      </div>

      {/* Name & Email */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="label">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            {...register("name")}
            className={cn("input", errors.name && "border-error")}
            placeholder="Your full name"
          />
          {errors.name && (
            <p className="text-sm text-error mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className={cn("input", errors.email && "border-error")}
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="text-sm text-error mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Phone & Preferred Contact */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="label">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="input"
            placeholder="+34 XXX XXX XXX"
          />
        </div>
        <div>
          <label className="label">Preferred Contact Method</label>
          <select
            {...register("preferredContact")}
            className="input"
          >
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </div>
      </div>

      {/* Property Reference & Budget */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="propertyReference" className="label">
            Property Reference (if applicable)
          </label>
          <input
            id="propertyReference"
            type="text"
            {...register("propertyReference")}
            className="input"
            placeholder="e.g., AE-001"
          />
        </div>
        <div>
          <label htmlFor="budget" className="label">
            Budget Range
          </label>
          <select {...register("budget")} className="input">
            {budgetRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="label">
          Your Message *
        </label>
        <textarea
          id="message"
          {...register("message")}
          rows={5}
          className={cn("input resize-none", errors.message && "border-error")}
          placeholder="Tell us about your requirements, questions, or how we can help you..."
        />
        {errors.message && (
          <p className="text-sm text-error mt-1">{errors.message.message}</p>
        )}
      </div>

      {/* Consent Checkboxes */}
      <div className="space-y-3">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("privacyConsent")}
            className={cn(
              "mt-1 w-4 h-4 rounded border-sand-300 text-navy focus:ring-gold",
              errors.privacyConsent && "border-error"
            )}
          />
          <span className="text-sm text-slate">
            I agree to the{" "}
            <a href="/privacy" className="text-navy underline hover:text-gold">
              Privacy Policy
            </a>{" "}
            and consent to Ambaum Estates processing my personal data. *
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="text-sm text-error ml-7">{errors.privacyConsent.message}</p>
        )}

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("marketingConsent")}
            className="mt-1 w-4 h-4 rounded border-sand-300 text-navy focus:ring-gold"
          />
          <span className="text-sm text-slate">
            I'd like to receive property updates and market insights via email.
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
        <Send size={18} />
        Send Message
      </Button>
    </form>
  );
}
