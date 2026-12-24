export const BRAND = {
  name: "Vrinda Flavours",
  tagline: "Pure Food. Pure Flavour. Pure Intent.",
  subTagline: "Where Tradition Meets Taste",
  whatsappNumber: "919997177467",
  whatsappDisplay: "+91 9997177467",
  instagramHandle: "@vrindaflavours",
  instagramUrl: "https://www.instagram.com/vrindaflavours/",
  fssaiPlaceholder: "Pending client license no.",
  supportEmailPlaceholder: "care@vrindaflavours.in (Pending client domain)",
  freeShippingThreshold: 399,
  standardShippingFee: 49,
  launchDate: "November 5, 2026",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
