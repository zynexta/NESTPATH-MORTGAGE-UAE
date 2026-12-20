"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(7, "Please enter a valid UAE or international phone number."),
  residency: z.enum(["UAE Resident", "UAE National", "Non-Resident"]),
  serviceType: z.string().min(1, "Please select a mortgage topic."),
  propertyValue: z.string().optional(),
  notes: z.string().max(1000, "Please keep notes under 1,000 characters.").optional(),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

export function EnquiryForm({
  defaultTopic = "First Home Mortgage",
  heading = "Request a Mortgage Consultation",
}: {
  defaultTopic?: string;
  heading?: string;
}) {
  const [preparedData, setPreparedData] = useState<EnquiryValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      residency: "UAE Resident",
      serviceType: defaultTopic,
    },
  });

  const buildWhatsAppUrl = (values: EnquiryValues) =>
    `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      `Hello NESTPATH, I would like a mortgage consultation.\nName: ${values.fullName}\nResidency: ${values.residency}\nTopic: ${values.serviceType}\nProperty Value: ${values.propertyValue || "Not specified"}\nEmail: ${values.email}\nPhone: ${values.phone}\nNotes: ${values.notes || "None"}`
    )}`;

  const onSubmit = (data: EnquiryValues) => {
    setPreparedData(data);
    window.open(buildWhatsAppUrl(data), "_blank", "noopener,noreferrer");
  };

  const whatsappPrefillUrl = preparedData
    ? buildWhatsAppUrl(preparedData)
    : SITE_CONFIG.whatsappHref;

  if (preparedData) {
    return (
      <div className="rounded-2xl border border-black/15 bg-[#f7f7f7] p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-black shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading font-bold text-xl text-black">
              Enquiry Summary Prepared
            </h3>
            <p className="text-sm text-[#303030]/80 mt-1 leading-relaxed">
              Your consultation details have been validated and formatted below. Because this website runs purely on the frontend without an active server backend, no data has been transmitted automatically—please send your prepared enquiry directly via WhatsApp or email.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-black/10 p-4 text-sm space-y-1.5 text-[#303030]">
          <p>
            <strong className="text-black">Name:</strong> {preparedData.fullName}
          </p>
          <p>
            <strong className="text-black">Residency:</strong> {preparedData.residency}
          </p>
          <p>
            <strong className="text-black">Topic:</strong> {preparedData.serviceType}
          </p>
          <p>
            <strong className="text-black">Phone:</strong> {preparedData.phone}
          </p>
          <p>
            <strong className="text-black">Email:</strong> {preparedData.email}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappPrefillUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-black text-white text-sm font-medium hover:bg-[#303030] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" color="#25D366" />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
              `NESTPATH Enquiry: ${preparedData.serviceType}`
            )}&body=${encodeURIComponent(
              `Name: ${preparedData.fullName}\nPhone: ${preparedData.phone}\nResidency: ${preparedData.residency}\nTopic: ${preparedData.serviceType}\nNotes: ${preparedData.notes || ""}`
            )}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-black text-black text-sm font-medium hover:bg-black hover:text-white transition-colors"
          >
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setPreparedData(null);
              reset();
            }}
            className="px-4 py-3 text-xs font-medium text-[#303030] hover:text-black underline cursor-pointer"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-black/15 bg-white p-6 sm:p-8 space-y-5"
      noValidate
    >
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#303030]/65 font-medium">
          Direct Advisory
        </p>
        <h3 className="font-heading font-bold text-xl sm:text-2xl text-black mt-1">
          {heading}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium text-[#303030] mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            {...register("fullName")}
            className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm text-black bg-white focus:outline-none focus:border-black"
          />
          {errors.fullName && (
            <p className="text-xs text-black font-medium mt-1">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-medium text-[#303030] mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+971 50 000 0000"
            {...register("phone")}
            className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm text-black bg-white focus:outline-none focus:border-black"
          />
          {errors.phone && (
            <p className="text-xs text-black font-medium mt-1">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-[#303030] mb-1.5">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="name@example.com"
            {...register("email")}
            className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm text-black bg-white focus:outline-none focus:border-black"
          />
          {errors.email && (
            <p className="text-xs text-black font-medium mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="residency" className="block text-xs font-medium text-[#303030] mb-1.5">
            Residency Status *
          </label>
          <select
            id="residency"
            {...register("residency")}
            className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm text-black bg-white focus:outline-none focus:border-black"
          >
            <option value="UAE Resident">UAE Resident</option>
            <option value="UAE National">UAE National</option>
            <option value="Non-Resident">Non-Resident</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="serviceType" className="block text-xs font-medium text-[#303030] mb-1.5">
            Mortgage Topic *
          </label>
          <select
            id="serviceType"
            {...register("serviceType")}
            className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm text-black bg-white focus:outline-none focus:border-black"
          >
            <option value="First Home Mortgage">First Home Mortgage</option>
            <option value="Ready Property Purchase">Ready Property Purchase</option>
            <option value="Off-Plan & Handover">Off-Plan &amp; Handover</option>
            <option value="Non-Resident Mortgage">Non-Resident Mortgage</option>
            <option value="Buyout & Refinance">Buyout &amp; Refinance</option>
            <option value="Equity Release">Equity Release</option>
            <option value="Islamic Home Finance">Islamic Home Finance</option>
            <option value="Commercial Mortgage">Commercial Mortgage</option>
          </select>
        </div>

        <div>
          <label htmlFor="propertyValue" className="block text-xs font-medium text-[#303030] mb-1.5">
            Estimated Property Value (AED)
          </label>
          <input
            id="propertyValue"
            type="text"
            placeholder="e.g. AED 2,000,000"
            {...register("propertyValue")}
            className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm text-black bg-white focus:outline-none focus:border-black"
          />
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="block text-xs font-medium text-[#303030] mb-1.5">
          Additional Context (Optional)
        </label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Tell us about your timeline, emirate, or questions..."
          {...register("notes")}
          className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm text-black bg-white focus:outline-none focus:border-black"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-black text-white text-sm font-medium hover:bg-[#303030] transition-colors cursor-pointer"
      >
        <WhatsAppIcon className="w-4 h-4" color="#25D366" />
        <span>Send Consultation via WhatsApp</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

