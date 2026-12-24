import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, X } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../config/brand";

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const [showDemoPill, setShowDemoPill] = useState(true);

  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Vrinda Flavours Logo"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-sage/50"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-cream">
                  {BRAND.name}
                </h3>
                <p className="text-xs text-sage">Where Tradition Meets Taste</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/80">
              {BRAND.tagline}
            </p>
            <div className="mt-4 rounded-xl border border-sage/25 bg-white/5 px-3 py-2 text-xs text-cream/85">
              <span className="font-semibold text-sage">FSSAI License No.:</span>{" "}
              <span className="italic">{BRAND.fssaiPlaceholder}</span>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vrinda Flavours on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cream transition hover:bg-amber"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={buildWhatsAppUrl("Hare Krishna! I have a question about Vrinda Flavours.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Vrinda Flavours on WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-cream transition hover:bg-amber"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Shop */}
          <div>
            <h4 className="font-display text-base font-bold text-cream">Shop</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/product/coffee" className="transition hover:text-amber">
                  100% Caffeine-Free Coffee
                </Link>
              </li>
              <li>
                <Link to="/product/magic-masala" className="transition hover:text-amber">
                  Sattvik Magic Masala
                </Link>
              </li>
              <li>
                <Link to="/product/pure-combo" className="transition hover:text-amber">
                  Pure Kitchen Combo (Save ₹39)
                </Link>
              </li>
              <li>
                <Link to="/bulk-gifting" className="transition hover:text-amber">
                  Bulk &amp; Temple Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Support */}
          <div>
            <h4 className="font-display text-base font-bold text-cream">Support</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/track-order" className="transition hover:text-amber">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/policies/shipping" className="transition hover:text-amber">
                  Shipping &amp; Delivery Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/refund" className="transition hover:text-amber">
                  Refund &amp; Replacement Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/privacy" className="transition hover:text-amber">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/terms" className="transition hover:text-amber">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="font-display text-base font-bold text-cream">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl("Hare Krishna! I would like to connect with Vrinda Flavours.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-cream underline decoration-sage/50 underline-offset-4 hover:text-amber"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </li>
              <li>
                Instagram:{" "}
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-cream underline decoration-sage/50 underline-offset-4 hover:text-amber"
                >
                  {BRAND.instagramHandle}
                </a>
              </li>
              <li>PAN India Shipping</li>
              <li className="text-xs text-cream/65">
                Support Email: {BRAND.supportEmailPlaceholder}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sage/20 pt-6 text-xs text-cream/70 sm:flex-row">
          <p>© {CURRENT_YEAR} Vrinda Flavours. Crafted with devotion.</p>
          {showDemoPill && (
            <div className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white/10 px-3 py-1 text-[11px] text-cream/90">
              <span>Client Preview Demo · Built by Nexsham Technologies</span>
              <button
                type="button"
                onClick={() => setShowDemoPill(false)}
                aria-label="Dismiss preview badge"
                className="rounded-full p-0.5 hover:bg-white/15"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};
