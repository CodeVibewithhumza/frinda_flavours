import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useCart } from "../context/useCart";
import { PRODUCT_LIST } from "../data/products";

const NAV_LINKS = [
  { label: "Shop", to: "/#shop-essentials" },
  { label: "The Pure Combo", to: "/product/pure-combo" },
  { label: "Our Story", to: "/our-story" },
  { label: "Bulk & Gifting", to: "/bulk-gifting" },
  { label: "Track Order", to: "/track-order" },
];

export const Navbar: React.FC = () => {
  const { totalItemsCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProducts = PRODUCT_LIST.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.highlights.some((h) => h.toLowerCase().includes(q))
    );
  });

  const handleNavClick = (to: string) => {
    setMobileMenuOpen(false);
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  };

  return (
    <>
      {/* Section 1: Sticky Announcement Bar */}
      <div className="sticky top-0 z-40 w-full bg-forest text-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-3 py-2 text-center text-[11px] font-medium tracking-wide sm:text-xs">
          <p className="truncate">
            ✨ 100% No Onion &amp; No Garlic <span className="mx-1.5 text-sage/70">|</span>{" "}
            100% Caffeine-Free <span className="mx-1.5 text-sage/70">|</span> PAN India Delivery 🇮🇳
          </p>
        </div>

        {/* Section 2: Main Navigation Header */}
        <header className="border-b border-sage/30 bg-cream/95 text-charcoal backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition hover:bg-parchment lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 focus:outline-none"
              aria-label="Vrinda Flavours Home"
            >
              <img
                src="/images/logo.jpg"
                alt="Vrinda Flavours Logo"
                className="h-10 w-10 rounded-full object-cover ring-1 ring-sage/50"
              />
              <div className="leading-tight">
                <span className="block font-display text-lg font-bold tracking-tight text-forest sm:text-xl">
                  Vrinda Flavours
                </span>
                <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-amber sm:block">
                  Pure Food · Pure Intent
                </span>
              </div>
            </Link>

            {/* Desktop Center Nav */}
            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((item) =>
                item.to.startsWith("/#") ? (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    className="text-sm font-medium text-charcoal/85 transition hover:text-forest"
                  >
                    {item.label}
                  </button>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    className={({ isActive }) =>
                      `text-sm font-medium transition hover:text-forest ${
                        isActive ? "font-semibold text-forest underline decoration-amber decoration-2 underline-offset-8" : "text-charcoal/85"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search products"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition hover:bg-parchment hover:text-forest"
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                aria-label="Account"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition hover:bg-parchment hover:text-forest"
              >
                <User className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open shopping cart (${totalItemsCount} items)`}
                className="relative inline-flex h-10 items-center gap-1.5 rounded-full bg-forest px-3.5 text-sm font-medium text-cream transition hover:bg-forest/90"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="hidden sm:inline">Cart</span>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber px-1 text-[11px] font-bold text-cream">
                  {totalItemsCount}
                </span>
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-cream p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-sage/30 pb-4">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/logo.jpg"
                  alt="Vrinda Flavours"
                  className="h-9 w-9 rounded-full object-cover"
                />
                <span className="font-display text-lg font-bold text-forest">
                  Vrinda Flavours
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-full p-2 text-charcoal hover:bg-parchment"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) =>
                item.to.startsWith("/#") ? (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-base font-medium text-charcoal transition hover:bg-parchment hover:text-forest"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-sage" />
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-charcoal transition hover:bg-parchment hover:text-forest"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-sage" />
                  </Link>
                )
              )}
            </nav>

            <div className="mt-auto rounded-2xl bg-parchment p-4 text-xs text-charcoal/80">
              <p className="font-semibold text-forest">Use Code: KRISHNA10</p>
              <p className="mt-1">
                10% off individual Coffee &amp; Magic Masala packs. Free PAN India shipping above ₹399.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-charcoal/45 p-4 pt-20 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-sage/40 bg-cream p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-sage/30 pb-3">
              <div className="flex flex-1 items-center gap-2.5">
                <Search className="h-5 w-5 text-forest" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search coffee, magic masala, combo..."
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/50 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1.5 text-charcoal hover:bg-parchment"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              {filteredProducts.length === 0 ? (
                <p className="py-6 text-center text-sm text-charcoal/70">
                  No products matched "{searchQuery}". Try "coffee" or "masala".
                </p>
              ) : (
                filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/product/${product.slug}`);
                    }}
                    className="flex w-full items-center justify-between rounded-xl bg-parchment/70 p-3 text-left transition hover:bg-parchment"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-forest">
                        {product.name}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-charcoal/70">
                        {product.shortDescription}
                      </p>
                    </div>
                    <span className="ml-3 shrink-0 rounded-full bg-cream px-2.5 py-1 text-xs font-bold text-forest">
                      ₹{product.price}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Account Demo Modal */}
      {accountOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-sage/40 bg-cream p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 text-forest">
                <Sparkles className="h-5 w-5 text-amber" />
                <h2 className="font-display text-xl font-bold">
                  Devotee Account (Demo)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                aria-label="Close account modal"
                className="rounded-full p-1.5 text-charcoal hover:bg-parchment"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
              In the live production storefront, customers sign in seamlessly via{" "}
              <span className="font-semibold text-forest">
                1-tap WhatsApp / SMS OTP
              </span>{" "}
              to view past orders, saved addresses, and instant reorder options.
            </p>
            <div className="mt-4 rounded-xl bg-parchment p-4 text-xs text-charcoal/80">
              For this interactive preview, you can place a simulated order in the Cart Drawer and track it immediately using your generated Order ID.
            </div>
            <div className="mt-5 flex gap-3">
              <Link
                to="/track-order"
                onClick={() => setAccountOpen(false)}
                className="flex-1 rounded-full bg-forest px-4 py-2.5 text-center text-sm font-semibold text-cream transition hover:bg-forest/90"
              >
                Go to Track Order
              </Link>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                className="rounded-full border border-sage px-4 py-2.5 text-sm font-medium text-charcoal transition hover:bg-parchment"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
