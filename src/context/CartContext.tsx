import React, { useEffect, useMemo, useState } from "react";
import { BRAND } from "../config/brand";
import { COUPONS } from "../data/coupons";
import { PRODUCTS, type ProductSlug } from "../data/products";
import {
  CartContext,
  type CartItem,
  type DemoOrder,
} from "./useCart";

const CART_STORAGE_KEY = "vrinda_flavours_cart_v1";
const COUPON_STORAGE_KEY = "vrinda_flavours_coupon_v1";
const ORDERS_STORAGE_KEY = "vrinda_flavours_demo_orders_v1";

const SEED_ORDER: DemoOrder = {
  orderId: "VF-DEMO-1001",
  createdAt: "2026-12-22T10:30:00.000Z",
  customerName: "Radhika Devi",
  city: "Mathura, Uttar Pradesh",
  items: [
    {
      slug: "pure-combo",
      name: PRODUCTS["pure-combo"].name,
      quantity: 1,
      price: PRODUCTS["pure-combo"].price,
    },
  ],
  discount: 0,
  shipping: 0,
  total: 399,
  paymentMethod: "Simulated Online Payment (Demo)",
  currentStage: 2,
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() => {
    try {
      return localStorage.getItem(COUPON_STORAGE_KEY) || null;
    } catch {
      return null;
    }
  });

  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed: DemoOrder[] = JSON.parse(saved);
        if (parsed.some((o) => o.orderId === SEED_ORDER.orderId)) {
          return parsed;
        }
        return [SEED_ORDER, ...parsed];
      }
      return [SEED_ORDER];
    } catch {
      return [SEED_ORDER];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponMessage, setCouponMessage] = useState<{
    type: "success" | "info" | "error";
    text: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [items]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, appliedCoupon);
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
  }, [appliedCoupon]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(demoOrders));
    } catch {
      // Ignore
    }
  }, [demoOrders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addToCart = (slug: ProductSlug, qty = 1, openDrawer = true) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === slug ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { slug, quantity: qty }];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      showToast(`${PRODUCTS[slug].shortName} added to cart`);
    }
  };

  const removeFromCart = (slug: ProductSlug) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const updateQuantity = (slug: ProductSlug, qty: number) => {
    if (qty <= 0) {
      removeFromCart(slug);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: qty } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    setCouponMessage(null);
  };

  const canUpgradeToCombo = useMemo(() => {
    if (items.length !== 1) return false;
    const only = items[0];
    return (
      only.quantity === 1 &&
      (only.slug === "coffee" || only.slug === "magic-masala")
    );
  }, [items]);

  const upgradeToCombo = () => {
    setItems([{ slug: "pure-combo", quantity: 1 }]);
    if (appliedCoupon === "KRISHNA10") {
      setAppliedCoupon(null);
      setCouponMessage({
        type: "info",
        text: "Upgraded to Pure Kitchen Combo (₹399). KRISHNA10 applies only to single packs.",
      });
    } else {
      setCouponMessage(null);
    }
    showToast("Upgraded to The Pure Kitchen Combo — Save ₹39!");
  };

  const totalItemsCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, i) => sum + (PRODUCTS[i.slug]?.price ?? 0) * i.quantity,
        0
      ),
    [items]
  );

  const eligibleSinglePackSubtotal = useMemo(
    () =>
      items.reduce((sum, i) => {
        const product = PRODUCTS[i.slug];
        if (!product || product.isCombo) return sum;
        return sum + product.price * i.quantity;
      }, 0),
    [items]
  );

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    const coupon = COUPONS[appliedCoupon];
    if (!coupon) return 0;
    const base = coupon.excludesCombo ? eligibleSinglePackSubtotal : subtotal;
    return Math.round((base * coupon.discountPercent) / 100);
  }, [appliedCoupon, eligibleSinglePackSubtotal, subtotal]);

  const applyCoupon = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setCouponMessage({ type: "error", text: "Please enter a coupon code." });
      return;
    }
    const coupon = COUPONS[code];
    if (!coupon) {
      setCouponMessage({
        type: "error",
        text: `Coupon "${code}" not recognized. Try KRISHNA10 on single packs.`,
      });
      return;
    }

    if (items.length === 0) {
      setCouponMessage({
        type: "info",
        text: "Add an item to your cart first to apply KRISHNA10.",
      });
      return;
    }

    if (coupon.excludesCombo && eligibleSinglePackSubtotal === 0) {
      setAppliedCoupon(null);
      setCouponMessage({
        type: "info",
        text: "KRISHNA10 applies to single packs only. The Pure Kitchen Combo is already discounted at ₹399 (Save ₹39).",
      });
      return;
    }

    setAppliedCoupon(code);
    const hasCombo = items.some((i) => PRODUCTS[i.slug]?.isCombo);
    setCouponMessage({
      type: "success",
      text: hasCombo
        ? `${code} applied! 10% off applied to your single packs (Pure Combo excluded as already discounted).`
        : `${code} applied! You saved 10% on your order.`,
    });
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponMessage(null);
  };

  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shippingFee =
    items.length === 0 || afterDiscount >= BRAND.freeShippingThreshold
      ? 0
      : BRAND.standardShippingFee;
  const freeShippingRemaining = Math.max(
    0,
    BRAND.freeShippingThreshold - afterDiscount
  );
  const finalTotal = afterDiscount + shippingFee;

  const placeDemoOrder = (customerName: string, city: string): DemoOrder => {
    const randomNum = 1020 + Math.floor(Math.random() * 8900);
    const newOrder: DemoOrder = {
      orderId: `VF-DEMO-${randomNum}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim() || "Devotee Guest",
      city: city.trim() || "Vrindavan, UP",
      items: items.map((i) => ({
        slug: i.slug,
        name: PRODUCTS[i.slug].name,
        quantity: i.quantity,
        price: PRODUCTS[i.slug].price,
      })),
      couponCode: appliedCoupon ?? undefined,
      discount: discountAmount,
      shipping: shippingFee,
      total: finalTotal,
      paymentMethod: "Simulated Online Payment (Demo)",
      currentStage: 0,
    };

    setDemoOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const findDemoOrder = (orderId: string) => {
    const clean = orderId.trim().toUpperCase();
    return demoOrders.find((o) => o.orderId.toUpperCase() === clean);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        upgradeToCombo,
        canUpgradeToCombo,
        totalItemsCount,
        subtotal,
        eligibleSinglePackSubtotal,
        appliedCoupon,
        couponMessage,
        applyCoupon,
        removeCoupon,
        discountAmount,
        shippingFee,
        freeShippingRemaining,
        finalTotal,
        demoOrders,
        placeDemoOrder,
        findDemoOrder,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
