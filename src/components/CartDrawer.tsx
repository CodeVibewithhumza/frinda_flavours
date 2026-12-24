import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "../config/brand";
import { PRODUCTS } from "../data/products";
import { type DemoOrder, useCart } from "../context/useCart";

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    canUpgradeToCombo,
    upgradeToCombo,
    subtotal,
    appliedCoupon,
    couponMessage,
    applyCoupon,
    removeCoupon,
    discountAmount,
    shippingFee,
    freeShippingRemaining,
    finalTotal,
    placeDemoOrder,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [completedOrder, setCompletedOrder] = useState<DemoOrder | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (checkoutModalOpen) {
          setCheckoutModalOpen(false);
        } else if (isCartOpen) {
          setIsCartOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, checkoutModalOpen, setIsCartOpen]);

  const progressPercent = Math.min(
    100,
    Math.round(((BRAND.freeShippingThreshold - freeShippingRemaining) / BRAND.freeShippingThreshold) * 100)
  );

  const buildWhatsAppOrderText = () => {
    const lines = [
      "Hare Krishna! I would like to order:",
      ...items.map((item) => {
        const p = PRODUCTS[item.slug];
        return `• ${p.name} × ${item.quantity} = ₹${p.price * item.quantity}`;
      }),
      "",
      `Subtotal: ₹${subtotal}`,
    ];
    if (appliedCoupon && discountAmount > 0) {
      lines.push(`Coupon Applied (${appliedCoupon}): -₹${discountAmount}`);
    }
    lines.push(
      `Shipping: ${shippingFee === 0 ? "FREE" : `₹${shippingFee}`}`,
      `Final Total: ₹${finalTotal}`
    );
    return lines.join("\n");
  };

  const handleSimulatedCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeDemoOrder(customerName, customerCity);
    setCompletedOrder(order);
  };

  const closeAllModals = () => {
    setCheckoutModalOpen(false);
    setCompletedOrder(null);
    setIsCartOpen(false);
    setCustomerName("");
    setCustomerCity("");
  };

  if (!isCartOpen && !checkoutModalOpen) return null;

  return (
    <>
      {/* Slide-Over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-xs"
            onClick={() => setIsCartOpen(false)}
          />
          <aside
            aria-label="Shopping Cart"
            className="relative z-10 flex h-dvh w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-sage/30 px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-forest" />
                <h2 className="font-display text-lg font-bold text-forest">
                  Your Sattvik Cart
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart drawer"
                className="rounded-full p-2 text-charcoal hover:bg-parchment"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="border-b border-sage/20 bg-parchment/70 px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-forest">
                <Truck className="h-4 w-4 text-amber" />
                {items.length === 0 ? (
                  <span>Free PAN India shipping on orders ₹{BRAND.freeShippingThreshold}+</span>
                ) : freeShippingRemaining === 0 ? (
                  <span>You unlocked FREE PAN India shipping!</span>
                ) : (
                  <span>
                    Add ₹{freeShippingRemaining} more for{" "}
                    <strong className="text-forest">FREE shipping</strong>
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sage/30">
                <div
                  className="h-full rounded-full bg-forest transition-all duration-300"
                  style={{ width: `${items.length === 0 ? 0 : progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-parchment text-forest">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-forest">
                    Your cart is empty
                  </h3>
                  <p className="mt-1 max-w-xs text-sm text-charcoal/70">
                    Explore our 100% Caffeine-Free Coffee, Magic Masala, or save ₹39 on The Pure Kitchen Combo.
                  </p>
                  <Link
                    to="/product/pure-combo"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-forest/90"
                  >
                    View Pure Kitchen Combo
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Smart Combo Upsell Banner */}
                  {canUpgradeToCombo && (
                    <div className="rounded-2xl border border-amber/40 bg-amber/10 p-3.5">
                      <div className="flex items-start gap-2.5">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                        <div className="flex-1">
                          <p className="text-xs font-bold uppercase tracking-wider text-amber">
                            Smart Combo Upgrade
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-charcoal">
                            Upgrade to <strong>The Pure Kitchen Combo</strong> (1 Coffee + 1 Magic Masala) for{" "}
                            <strong>₹399</strong> — save ₹39 &amp; unlock Free Shipping!
                          </p>
                          <button
                            type="button"
                            onClick={upgradeToCombo}
                            className="mt-2.5 rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-cream transition hover:bg-amber"
                          >
                            Upgrade to Combo (₹399)
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Line Items */}
                  {items.map((item) => {
                    const product = PRODUCTS[item.slug];
                    if (!product) return null;
                    return (
                      <div
                        key={item.slug}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-sage/30 bg-parchment/50 p-3.5"
                      >
                        <div className="min-w-0 flex-1">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={() => setIsCartOpen(false)}
                            className="block truncate font-display text-sm font-bold text-forest hover:underline"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-charcoal/70">
                            ₹{product.price} each
                          </p>
                          <div className="mt-2.5 inline-flex items-center rounded-full border border-sage/50 bg-cream">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.slug, item.quantity - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="p-1.5 text-charcoal hover:text-forest"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="p-1.5 text-charcoal hover:text-forest"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <span className="text-sm font-bold text-forest">
                            ₹{product.price * item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.slug)}
                            aria-label={`Remove ${product.name}`}
                            className="rounded-full p-1.5 text-charcoal/50 transition hover:bg-cream hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {/* Coupon Code Input */}
                  <div className="rounded-2xl border border-sage/30 bg-parchment/40 p-3.5">
                    <label
                      htmlFor="cart-coupon"
                      className="flex items-center gap-1.5 text-xs font-semibold text-forest"
                    >
                      <Tag className="h-3.5 w-3.5 text-amber" />
                      Have a creator coupon? (Try KRISHNA10)
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="cart-coupon"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter code (e.g. KRISHNA10)"
                        className="flex-1 rounded-xl border border-sage/50 bg-cream px-3 py-2 text-xs uppercase text-charcoal placeholder:normal-case placeholder:text-charcoal/45 focus:border-forest focus:outline-none"
                      />
                      {appliedCoupon ? (
                        <button
                          type="button"
                          onClick={() => {
                            removeCoupon();
                            setCouponInput("");
                          }}
                          className="rounded-xl border border-sage px-3 py-2 text-xs font-semibold text-charcoal hover:bg-parchment"
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => applyCoupon(couponInput)}
                          className="rounded-xl bg-forest px-4 py-2 text-xs font-semibold text-cream transition hover:bg-forest/90"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    {couponMessage && (
                      <p
                        className={`mt-2 text-[11px] leading-snug ${
                          couponMessage.type === "error"
                            ? "text-red-700"
                            : couponMessage.type === "success"
                            ? "font-medium text-forest"
                            : "text-charcoal/80"
                        }`}
                      >
                        {couponMessage.text}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals & Dual Checkout */}
            {items.length > 0 && (
              <div className="border-t border-sage/30 bg-parchment/60 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <div className="space-y-1.5 text-xs text-charcoal/85">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between font-medium text-forest">
                      <span>Discount ({appliedCoupon})</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? "FREE" : `₹${shippingFee}`}</span>
                  </div>
                  <div className="flex justify-between border-t border-sage/30 pt-2 text-base font-bold text-forest">
                    <span>Total</span>
                    <span>₹{finalTotal}</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutModalOpen(true);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-amber"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Pay Online (Simulated Demo) · ₹{finalTotal}
                  </button>

                  <a
                    href={buildWhatsAppUrl(buildWhatsAppOrderText())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-forest bg-cream px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-parchment"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Simulated Online Payment Modal */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-sage/40 bg-cream p-6 shadow-2xl">
            {completedOrder ? (
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest/10 text-forest">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-forest">
                  Hare Krishna! Order Placed
                </h2>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-amber">
                  Demo Mode — Payment Simulated
                </p>
                <div className="mt-4 rounded-xl bg-parchment p-4 text-left text-sm">
                  <p className="text-xs text-charcoal/70">Generated Order ID</p>
                  <p className="font-mono text-lg font-bold text-forest">
                    {completedOrder.orderId}
                  </p>
                  <p className="mt-2 text-xs text-charcoal/80">
                    Total Paid (Simulated): <strong>₹{completedOrder.total}</strong>
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    to={`/track-order?id=${completedOrder.orderId}`}
                    onClick={closeAllModals}
                    className="flex-1 rounded-full bg-forest px-4 py-2.5 text-center text-sm font-semibold text-cream hover:bg-forest/90"
                  >
                    Track This Order
                  </Link>
                  <button
                    type="button"
                    onClick={closeAllModals}
                    className="rounded-full border border-sage px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-parchment"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSimulatedCheckout}>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-amber/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber">
                      Demo Mode — Payment Simulated
                    </span>
                    <h2 className="mt-2 font-display text-xl font-bold text-forest">
                      Complete Demo Order
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckoutModalOpen(false)}
                    aria-label="Close simulated checkout"
                    className="rounded-full p-1.5 text-charcoal hover:bg-parchment"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                  No real card or UPI details are collected in this preview. In production, Razorpay / Cashfree handles 1-click UPI &amp; cards.
                </p>

                <div className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      Your Name
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className="mt-1 w-full rounded-xl border border-sage/50 bg-parchment/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-city"
                      className="block text-xs font-semibold text-charcoal"
                    >
                      Delivery City
                    </label>
                    <input
                      id="demo-city"
                      type="text"
                      required
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder="e.g. Vrindavan, Uttar Pradesh"
                      className="mt-1 w-full rounded-xl border border-sage/50 bg-parchment/40 px-3.5 py-2.5 text-sm focus:border-forest focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-parchment px-4 py-3 text-sm">
                  <span className="font-medium text-charcoal">Order Total</span>
                  <span className="font-bold text-forest">₹{finalTotal}</span>
                </div>

                <button
                  type="submit"
                  className="mt-5 w-full rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-amber"
                >
                  Complete Demo Order
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
