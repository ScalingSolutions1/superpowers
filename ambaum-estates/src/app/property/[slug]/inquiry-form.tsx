"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Calendar, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inquirySchema = z.object({
  type: z.enum(["info", "viewing"]),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please enter a message"),
  preferredDate: z.string().optional(),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "You must accept the privacy policy",
  }),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

interface PropertyInquiryFormProps {
  propertyReference: string;
  propertyTitle: string;
}

export default function PropertyInquiryForm({
  propertyReference,
  propertyTitle,
}: PropertyInquiryFormProps) {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success">("idle");
  const [inquiryType, setInquiryType] = useState<"info" | "viewing">("info");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      type: "info",
      message: `I am interested in property ${propertyReference} - ${propertyTitle}. Please send me more information.`,
      privacyConsent: false,
    },
  });

  const handleTypeChange = (type: "info" | "viewing") => {
    setInquiryType(type);
    setValue("type", type);
    if (type === "viewing") {
      setValue(
        "message",
        `I would like to schedule a viewing for property ${propertyReference} - ${propertyTitle}.`
      );
    } else {
      setValue(
        "message",
        `I am interested in property ${propertyReference} - ${propertyTitle}. Please send me more information.`
      );
    }
  };

  const onSubmit = async (data: InquiryFormData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Inquiry submitted:", { ...data, propertyReference });

      setSubmitStatus("success");
      reset();
    } catch (error) {
      console.error("Error submitting inquiry:", error);
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="bg-white rounded-xl shadow-soft p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
          <CheckCircle size={24} className="text-success" />
        </div>
        <h3 className="font-display text-lg text-navy mb-2">Thank You!</h3>
        <p className="text-sm text-slate mb-4">
          Your inquiry has been sent. We'll get back to you shortly.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSubmitStatus("idle")}
        >
          Send Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-soft p-6">
      <h3 className="font-display text-lg text-navy mb-4">
        Interested in this property?
      </h3>

      {/* Type Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => handleTypeChange("info")}
          className={cn(
            "flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors",
            inquiryType === "info"
              ? "bg-navy text-white"
              : "bg-sand-100 text-charcoal hover:bg-sand-200"
          )}
        >
          <Send size={14} className="inline mr-1.5" />
          Get Info
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange("viewing")}
          className={cn(
            "flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors",
            inquiryType === "viewing"
              ? "bg-navy text-white"
              : "bg-sand-100 text-charcoal hover:bg-sand-200"
          )}
        >
          <Calendar size={14} className="inline mr-1.5" />
          Book Viewing
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input type="hidden" {...register("type")} />

        <div>
          <input
            {...register("name")}
            placeholder="Your name *"
            className={cn(
              "input text-sm",
              errors.name && "border-error"
            )}
          />
          {errors.name && (
            <p className="text-xs text-error mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("email")}
            type="email"
            placeholder="Email address *"
            className={cn(
              "input text-sm",
              errors.email && "border-error"
            )}
          />
          {errors.email && (
            <p className="text-xs text-error mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("phone")}
            type="tel"
            placeholder="Phone number"
            className="input text-sm"
          />
        </div>

        {inquiryType === "viewing" && (
          <div>
            <input
              {...register("preferredDate")}
              type="date"
              placeholder="Preferred viewing date"
              className="input text-sm"
              min={new Date().toISOString().split("T")[0]}
            />
          </div>
        )}

        <div>
          <textarea
            {...register("message")}
            rows={3}
            placeholder="Your message *"
            className={cn(
              "input text-sm resize-none",
              errors.message && "border-error"
            )}
          />
          {errors.message && (
            <p className="text-xs text-error mt-1">{errors.message.message}</p>
          )}
        </div>

        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            {...register("privacyConsent")}
            className={cn(
              "mt-1 w-4 h-4 rounded border-sand-300 text-navy focus:ring-gold",
              errors.privacyConsent && "border-error"
            )}
          />
          <span className="text-xs text-slate">
            I agree to the Privacy Policy and consent to being contacted
            regarding this inquiry. *
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="text-xs text-error">{errors.privacyConsent.message}</p>
        )}

        <Button
          type="submit"
          className="w-full"
          loading={isSubmitting}
        >
          <Send size={16} />
          {inquiryType === "viewing" ? "Request Viewing" : "Send Inquiry"}
        </Button>
      </form>
    </div>
  );
}
