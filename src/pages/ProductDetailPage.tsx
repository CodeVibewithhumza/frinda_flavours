import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl } from "../config/brand";
import { useCart } from "../context/useCart";
import { PRODUCTS, type ProductSlug } from "../data/products";
import { ProductVisual } from "../components/ProductVisual";

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS[(slug as ProductSlug) || "coffee"] ?? PRODUCTS.coffee;
  return <ProductDetailContent key={product.slug} product={product} />;
};

const ProductDetailContent: React.FC<{ product: (typeof PRODUCTS)[ProductSlug] }> = ({
  product,
}) => {
  const { addToCart } = useCart();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product.slug]);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (/^[1-8][0-9]{5}$/.test(cleaned)) {
      setPincodeResult({
        valid: true,
        message: `Deliverable to ${cleaned} · Estimated 4–6 business days across India`,
      });
    } else {
      setPincodeResult({
        valid: false,
        message:
          "Please enter a valid 6-digit Indian pincode (starting with digits 1–8).",
      });
    }
  };

  const activeMedia = product.gallery[selectedIndex] ?? product.gallery[0];

  return (
    <div className="bg-cream pb-24 md:pb-16">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-charcoal/70">
          <Link to="/" className="inline-flex items-center gap-1 font-medium text-forest hover:underline">
            <ChevronLeft className="h-3.5 w-3.5" />
            Home
          </Link>
          <span>/</span>
          <span className="truncate font-medium text-charcoal">{product.shortName}</span>
        </nav>

        {/* Main 2-Column Product Hero */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-6">
            <div className="aspect-square overflow-hidden rounded-3xl border border-sage/40 bg-parchment shadow-sm">
              <ProductVisual item={activeMedia} />
            </div>
            <p className="mt-2 text-center text-xs text-charcoal/65">
              {activeMedia.caption}
            </p>

            {/* Thumbnails */}
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {product.gallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View ${item.caption}`}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${
                    selectedIndex === idx
                      ? "border-forest ring-2 ring-forest/20"
                      : "border-sage/30 opacity-80 hover:opacity-100"
                  }`}
                >
                  <ProductVisual item={item} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info & Actions */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber">
              <Sparkles className="h-3.5 w-3.5" />
              {product.badge}
            </span>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-forest sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-forest">
                ₹{product.price}.00
              </span>
              {product.mrp && (
                <>
                  <span className="text-lg text-charcoal/50 line-through">
                    ₹{product.mrp}.00
                  </span>
                  <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest">
                    {product.savingsText}
                  </span>
                </>
              )}
              <span className="text-xs text-charcoal/65">(Incl. of all taxes)</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-charcoal/85 sm:text-base">
              {product.longDescription}
            </p>

            {/* Key Highlights */}
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {product.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2 rounded-xl border border-sage/30 bg-parchment/60 px-3 py-2 text-xs font-medium text-forest"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-amber" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Desktop Dual CTAs */}
            <div className="mt-7 hidden gap-3 md:flex">
              <button
                type="button"
                onClick={() => addToCart(product.slug, 1, true)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-sm font-semibold text-cream shadow-sm transition hover:bg-amber"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart · ₹{product.price}
              </button>

              <a
                href={buildWhatsAppUrl(product.whatsappPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-forest bg-cream px-6 py-4 text-sm font-semibold text-forest transition hover:bg-parchment"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Order on WhatsApp
              </a>
            </div>

            {/* Pincode Serviceability Checker */}
            <div className="mt-7 rounded-2xl border border-sage/35 bg-parchment/70 p-4">
              <form onSubmit={handlePincodeCheck}>
                <label
                  htmlFor="pincode-input"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest"
                >
                  <MapPin className="h-3.5 w-3.5 text-amber" />
                  Check PAN India Delivery
                </label>
                <div className="mt-2.5 flex gap-2">
                  <input
                    id="pincode-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                    placeholder="Enter 6-digit pincode (e.g. 281121)"
                    className="flex-1 rounded-xl border border-sage/50 bg-cream px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold text-cream transition hover:bg-amber"
                  >
                    Check
                  </button>
                </div>
              </form>
              {pincodeResult && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    pincodeResult.valid ? "text-forest" : "text-red-700"
                  }`}
                >
                  {pincodeResult.message}
                </p>
              )}
            </div>

            {/* How to Prepare / Use */}
            <div className="mt-7 rounded-2xl border border-sage/35 bg-cream p-5">
              <h2 className="font-display text-lg font-bold text-forest">
                {product.howToPrepareTitle}
              </h2>
              <ol className="mt-3 space-y-2.5">
                {product.howToPrepareSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-charcoal/85">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-bold text-cream">
                      {i + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Specs & FAQs Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Specs / Ingredients Block */}
          <div className="rounded-3xl border border-sage/35 bg-parchment/60 p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-forest">
              Pack Specifications &amp; Label Details
            </h2>
            <p className="mt-1 text-xs text-charcoal/70">
              Fields marked “Pending client label” will be updated from final packaging before live launch.
            </p>

            <dl className="mt-5 divide-y divide-sage/25 text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex items-start justify-between gap-4 py-3">
                  <dt className="font-medium text-charcoal">{spec.label}</dt>
                  <dd className="text-right">
                    {spec.isPending ? (
                      <span className="inline-block rounded-full bg-amber/15 px-2.5 py-0.5 text-xs font-semibold text-amber">
                        {spec.value}
                      </span>
                    ) : (
                      <span className="text-charcoal/80">{spec.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* FAQ Accordion */}
          <div className="rounded-3xl border border-sage/35 bg-parchment/60 p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-forest">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-sage/30 bg-cream"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-forest"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-sage/20 px-4 py-3 text-sm leading-relaxed text-charcoal/80">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Buy Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sage/40 bg-cream/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(31,78,70,0.1)] backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <div className="shrink-0 pr-1">
            <p className="text-[10px] font-medium uppercase tracking-wider text-charcoal/65">
              Price
            </p>
            <p className="font-display text-lg font-bold leading-none text-forest">
              ₹{product.price}
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product.slug, 1, true)}
            className="flex-1 rounded-full bg-forest px-4 py-3 text-xs font-semibold text-cream transition active:scale-[0.99]"
          >
            Add to Cart
          </button>
          <a
            href={buildWhatsAppUrl(product.whatsappPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            className="inline-flex items-center justify-center gap-1 rounded-full border border-forest bg-cream px-3.5 py-3 text-xs font-semibold text-forest"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
