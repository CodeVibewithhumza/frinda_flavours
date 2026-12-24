import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { useCart } from "./context/useCart";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { HomePage } from "./pages/HomePage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { OurStoryPage } from "./pages/OurStoryPage";
import { BulkGiftingPage } from "./pages/BulkGiftingPage";
import { TrackOrderPage } from "./pages/TrackOrderPage";
import { PolicyPage } from "./pages/PolicyPage";

const RouteTitleUpdater: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Vrinda Flavours | 100% Caffeine-Free Coffee & No Onion No Garlic Masala",
      "/product/coffee": "100% Caffeine-Free Coffee | Vrinda Flavours",
      "/product/magic-masala": "Sattvik Magic Masala | Vrinda Flavours",
      "/product/pure-combo": "The Pure Kitchen Combo | Vrinda Flavours",
      "/our-story": "Our Sacred Beginning | Vrinda Flavours",
      "/bulk-gifting": "Bulk, Temple & Festive Gifting | Vrinda Flavours",
      "/track-order": "Track Your Order | Vrinda Flavours",
    };

    if (pathname.startsWith("/policies/")) {
      document.title = "Store Policies | Vrinda Flavours";
    } else {
      document.title =
        titles[pathname] ||
        "Vrinda Flavours | Pure Food. Pure Flavour. Pure Intent.";
    }
  }, [pathname]);

  return null;
};

const ToastBanner: React.FC = () => {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;
  return (
    <div
      role="status"
      className="fixed left-1/2 top-28 z-50 -translate-x-1/2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-cream shadow-lg ring-1 ring-sage/40"
    >
      {toastMessage}
    </div>
  );
};

export function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <RouteTitleUpdater />
        <div className="flex min-h-dvh flex-col bg-cream text-charcoal">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="/bulk-gifting" element={<BulkGiftingPage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route path="/policies/:slug" element={<PolicyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <FloatingWhatsApp />
          <ToastBanner />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
