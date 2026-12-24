import React from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../config/brand";

export const FloatingWhatsApp: React.FC = () => {
  const { pathname } = useLocation();
  const isProductPage = pathname.startsWith("/product/");

  return (
    <a
      href={buildWhatsAppUrl("Hare Krishna! I would like to know more about Vrinda Flavours products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or chat on WhatsApp"
      className={`fixed right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#1EBE5D] ${
        isProductPage ? "bottom-24 md:bottom-6" : "bottom-5"
      }`}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Order</span>
    </a>
  );
};
