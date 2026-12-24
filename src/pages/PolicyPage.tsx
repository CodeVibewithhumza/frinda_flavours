import React from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { BRAND } from "../config/brand";

const POLICY_CONTENT: Record<
  string,
  { title: string; subtitle: string; paragraphs: string[] }
> = {
  shipping: {
    title: "Shipping & Delivery Policy",
    subtitle: "Demo Policy Copy · Confirm final COD & courier SLAs with client",
    paragraphs: [
      `Vrinda Flavours ships PAN India. Orders above ₹${BRAND.freeShippingThreshold} qualify for Free Shipping; orders below this threshold carry a flat shipping charge of ₹${BRAND.standardShippingFee} (demo rule—confirm final threshold with client).`,
      "Standard dispatch takes 1–2 business days, with estimated delivery in 4–6 business days across major Indian cities and towns.",
      "Once dispatched, customers receive an automated WhatsApp/SMS tracking link to follow their parcel.",
    ],
  },
  refund: {
    title: "Refund & Replacement Policy",
    subtitle: "Demo Policy Copy · Confirm final return window with client",
    paragraphs: [
      "Because our products are consumable food items, opened jars or pouches cannot be returned unless damaged or defective upon arrival.",
      "If your parcel arrives damaged, tampered with, or incorrect, please share an unboxing photo on WhatsApp (+91 9997177467) within 48 hours of delivery for a prompt replacement or refund.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "Demo Policy Copy · Confirm final domain & grievance officer details",
    paragraphs: [
      "Vrinda Flavours respects your privacy. Customer name, delivery address, and phone number are used solely to fulfill orders and share delivery updates.",
      "In this client preview demo, cart items and simulated orders are stored locally in your browser's localStorage and no real payment credentials are collected.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "Demo Policy Copy · Confirm final legal entity details before launch",
    paragraphs: [
      "By placing an order with Vrinda Flavours, you agree to provide accurate delivery and contact information.",
      "Product weights, shelf life, nutrition panels, and FSSAI registration numbers marked 'Pending client label' will be finalized against printed packaging prior to live commercial launch.",
    ],
  },
};

export const PolicyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const policy = POLICY_CONTENT[slug || "shipping"] ?? POLICY_CONTENT.shipping;

  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:underline"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mt-5 rounded-3xl border border-sage/40 bg-parchment/60 p-6 sm:p-10">
          <span className="inline-block rounded-full bg-amber/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber">
            {policy.subtitle}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-forest">
            {policy.title}
          </h1>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal/85 sm:text-base">
            {policy.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
