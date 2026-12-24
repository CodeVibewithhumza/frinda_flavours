import React from "react";
import type { ProductGalleryItem } from "../data/products";

interface ProductVisualProps {
  item: ProductGalleryItem;
  className?: string;
}

/**
 * Renders either real product photography or studio-styled packaging mockups.
 *
 * PRE-LAUNCH NOTE:
 * Replace "mockup-masala", "mockup-combo", and "mockup-label" blocks with
 * high-resolution client jar & back-label photography before live launch.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({
  item,
  className = "",
}) => {
  if (item.type === "photo" && item.src) {
    return (
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  if (item.type === "mockup-masala") {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-parchment via-cream to-[#EAE3D2] p-6 ${className}`}
        role="img"
        aria-label={item.alt}
      >
        {/* Subtle studio pedestal shadow */}
        <div className="relative flex flex-col items-center">
          {/* Jar Lid */}
          <div className="h-6 w-28 rounded-t-xl bg-gradient-to-r from-[#173D36] via-forest to-[#265D53] shadow-sm ring-1 ring-forest/20" />
          <div className="h-1.5 w-30 rounded-sm bg-amber/80" />
          {/* Jar Body */}
          <div className="relative flex h-48 w-36 flex-col items-center justify-between overflow-hidden rounded-b-2xl rounded-t-md border border-sage/40 bg-gradient-to-br from-[#FFFDF9] via-cream to-[#EDE5D3] p-3 shadow-[0_20px_35px_-12px_rgba(31,78,70,0.25)]">
            <div className="w-full border-b border-sage/30 pb-1.5 text-center">
              <p className="font-display text-[11px] font-bold tracking-wide text-forest">
                वृंदा FLAVOURS
              </p>
              <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-amber">
                Sattvik Kitchen
              </p>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <span className="rounded-full bg-forest/10 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-forest">
                100% No Onion &amp; Garlic
              </span>
              <p className="mt-1.5 font-display text-lg font-bold leading-tight text-forest">
                Magic
                <br />
                Masala
              </p>
              <div className="mt-2 h-1.5 w-14 rounded-full bg-amber/70" />
            </div>
            <div className="w-full rounded-md bg-forest px-2 py-1 text-center text-[8px] font-medium tracking-wide text-cream">
              Bhog &amp; Prasadam Safe
            </div>
          </div>
          {/* Coaster Shadow */}
          <div className="mt-1 h-3 w-40 rounded-full bg-[#C7B99D]/55 blur-[2px]" />
        </div>
        <span className="mt-3 rounded-full bg-cream/90 px-2.5 py-0.5 text-[10px] font-medium text-charcoal/70 ring-1 ring-sage/40">
          Studio Mockup · Final Jar Photo Pending
        </span>
      </div>
    );
  }

  if (item.type === "mockup-combo") {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-parchment via-cream to-[#EAE3D2] p-5 ${className}`}
        role="img"
        aria-label={item.alt}
      >
        <div className="flex items-end justify-center gap-3">
          {/* Coffee Pouch Mini */}
          <div className="relative flex h-44 w-28 flex-col items-center justify-between rounded-xl border border-amber/30 bg-gradient-to-b from-[#DF9E46] via-[#D2892B] to-[#BC751E] p-2.5 text-center shadow-[0_18px_30px_-12px_rgba(44,53,49,0.3)]">
            <div className="w-full rounded-md bg-cream/95 px-1.5 py-2">
              <p className="font-display text-[10px] font-bold text-forest">
                वृंदा FLAVOURS
              </p>
              <p className="mt-0.5 text-[7px] font-bold uppercase tracking-wider text-charcoal">
                100% Caffeine-Free
              </p>
              <p className="font-display text-sm font-extrabold text-amber">
                COFFEE
              </p>
            </div>
            <div className="h-12 w-full rounded-md bg-[#4A2E1B]/85" />
          </div>

          {/* Plus Badge */}
          <div className="mb-16 flex h-7 w-7 items-center justify-center rounded-full bg-forest text-xs font-bold text-cream shadow">
            +
          </div>

          {/* Magic Masala Jar Mini */}
          <div className="flex flex-col items-center">
            <div className="h-4 w-20 rounded-t-lg bg-forest" />
            <div className="flex h-36 w-26 flex-col items-center justify-between rounded-b-xl border border-sage/40 bg-cream p-2 text-center shadow-[0_18px_30px_-12px_rgba(31,78,70,0.28)]">
              <p className="font-display text-[9px] font-bold text-forest">
                वृंदा FLAVOURS
              </p>
              <div>
                <p className="text-[7px] font-semibold uppercase tracking-wider text-amber">
                  No Onion · No Garlic
                </p>
                <p className="mt-0.5 font-display text-sm font-bold leading-tight text-forest">
                  Magic Masala
                </p>
              </div>
              <div className="w-full rounded bg-forest/10 py-0.5 text-[7px] font-semibold text-forest">
                Sattvik Blend
              </div>
            </div>
          </div>
        </div>
        <span className="mt-4 rounded-full bg-forest px-3 py-1 text-[10px] font-semibold tracking-wide text-cream">
          Pure Kitchen Combo · Save ₹39
        </span>
      </div>
    );
  }

  // mockup-label
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-parchment p-6 text-center ${className}`}
      role="img"
      aria-label={item.alt}
    >
      <div className="w-full max-w-xs rounded-2xl border border-sage/50 bg-cream p-5 text-left shadow-sm">
        <div className="flex items-center justify-between border-b border-sage/30 pb-2">
          <span className="font-display text-sm font-bold text-forest">
            Back-of-Pack Label
          </span>
          <span className="rounded-full bg-amber/15 px-2 py-0.5 text-[10px] font-semibold text-amber">
            Pending Client Print
          </span>
        </div>
        <dl className="mt-3 space-y-2 text-xs text-charcoal/80">
          <div className="flex justify-between gap-2">
            <dt className="font-medium text-charcoal">Net Weight</dt>
            <dd className="italic text-charcoal/60">Pending client label</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="font-medium text-charcoal">Shelf Life</dt>
            <dd className="italic text-charcoal/60">Pending client label</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="font-medium text-charcoal">Nutrition Facts</dt>
            <dd className="italic text-charcoal/60">Pending client label</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="font-medium text-charcoal">FSSAI Reg. No.</dt>
            <dd className="italic text-charcoal/60">Pending client license</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};
