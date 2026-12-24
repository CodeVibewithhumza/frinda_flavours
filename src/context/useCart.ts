import { createContext, useContext } from "react";
import type { ProductSlug } from "../data/products";

export interface CartItem {
  slug: ProductSlug;
  quantity: number;
}

export interface DemoOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  city: string;
  items: { slug: ProductSlug; name: string; quantity: number; price: number }[];
  couponCode?: string;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: "Simulated Online Payment (Demo)" | "WhatsApp Order";
  currentStage: 0 | 1 | 2 | 3; // 0: Confirmed, 1: Packed with Care, 2: In Transit, 3: Delivered
}

export interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (slug: ProductSlug, qty?: number, openDrawer?: boolean) => void;
  removeFromCart: (slug: ProductSlug) => void;
  updateQuantity: (slug: ProductSlug, qty: number) => void;
  clearCart: () => void;
  upgradeToCombo: () => void;
  canUpgradeToCombo: boolean;
  totalItemsCount: number;
  subtotal: number;
  eligibleSinglePackSubtotal: number;
  appliedCoupon: string | null;
  couponMessage: { type: "success" | "info" | "error"; text: string } | null;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  discountAmount: number;
  shippingFee: number;
  freeShippingRemaining: number;
  finalTotal: number;
  demoOrders: DemoOrder[];
  placeDemoOrder: (customerName: string, city: string) => DemoOrder;
  findDemoOrder: (orderId: string) => DemoOrder | undefined;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
