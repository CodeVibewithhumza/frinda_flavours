import React, { useState } from "react";
import { CheckCircle2, Gift, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "../config/brand";
import { useCart } from "../context/useCart";

type InquiryType = "Temple / Bhog Seva" | "Festive Hampers" | "Retail Stockist";

export const BulkGiftingPage: React.FC = () => {
  const { showToast } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [inquiryType, setInquiryType] = useState<InquiryType>("Temple / Bhog Seva");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast("Bulk inquiry recorded! You can also send it directly on WhatsApp.");
  };

  const whatsappMessage = [
    "Hare Krishna! Bulk / Gifting Inquiry for Vrinda Flavours:",
    `• Name: ${name || "Not specified"}`,
    `• Phone: ${phone || "Not specified"}`,
    `• City: ${city || "Not specified"}`,
    `• Inquiry Type: ${inquiryType}`,
    `• Estimated Quantity: ${quantity || "Not specified"}`,
    notes ? `• Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-parchment px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber ring-1 ring-sage/40">
            <Gift className="h-3.5 w-3.5" />
            Temple Seva · Festive Hampers · Retail
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-forest sm:text-4xl">
            Bulk, Temple &amp; Festive Gifting
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/80 sm:text-base">
            Planning prasadam distributions, Janmashtami / Diwali hampers, or
            stocking Vrinda Flavours in your community store? Share your
            requirement below.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-sage/40 bg-parchment/60 p-6 shadow-sm sm:p-8">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-forest">
                Inquiry Received (Demo)
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/80">
                Thank you, <strong>{name}</strong>. Tap below to send these exact
                details directly to the Vrinda Flavours team on WhatsApp for an
                immediate quote.
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1EBE5D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send This Inquiry on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-sage px-6 py-3 text-sm font-semibold text-charcoal hover:bg-cream"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="bulk-name" className="block text-xs font-semibold text-forest">
                    Full Name *
                  </label>
                  <input
                    id="bulk-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Gaurav Das"
                    className="mt-1.5 w-full rounded-xl border border-sage/50 bg-cream px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="bulk-phone" className="block text-xs font-semibold text-forest">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="bulk-phone"
                    type="tel"
                    required
                    pattern="[0-9+\-\s]{10,15}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="mt-1.5 w-full rounded-xl border border-sage/50 bg-cream px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="bulk-city" className="block text-xs font-semibold text-forest">
                    City &amp; State *
                  </label>
                  <input
                    id="bulk-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Vrindavan, Uttar Pradesh"
                    className="mt-1.5 w-full rounded-xl border border-sage/50 bg-cream px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="bulk-type" className="block text-xs font-semibold text-forest">
                    Inquiry Type *
                  </label>
                  <select
                    id="bulk-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                    className="mt-1.5 w-full rounded-xl border border-sage/50 bg-cream px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                  >
                    <option value="Temple / Bhog Seva">Temple / Bhog Seva</option>
                    <option value="Festive Hampers">Festive Hampers</option>
                    <option value="Retail Stockist">Retail Stockist</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="bulk-qty" className="block text-xs font-semibold text-forest">
                  Estimated Quantity (Jars / Combos) *
                </label>
                <input
                  id="bulk-qty"
                  type="text"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 50 Pure Kitchen Combos"
                  className="mt-1.5 w-full rounded-xl border border-sage/50 bg-cream px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="bulk-notes" className="block text-xs font-semibold text-forest">
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="bulk-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred delivery date, custom gift ribbon message, etc."
                  className="mt-1.5 w-full rounded-xl border border-sage/50 bg-cream px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-amber"
                >
                  <Send className="h-4 w-4" />
                  Submit Bulk Inquiry
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-forest bg-cream px-6 py-3.5 text-sm font-semibold text-forest transition hover:bg-parchment"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Direct WhatsApp Chat
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
