export interface CreatorTestimonial {
  id: string;
  quote: string;
  context: string;
  image?: string;
  imageAlt?: string;
  dateLabel: string;
}

// Authentic creator quotes from the Vrinda Flavours Master Blueprint & December 2026 Instagram collaborations.
// No invented names, star ratings, or review counts.
export const CREATOR_TESTIMONIALS: CreatorTestimonial[] = [
  {
    id: "creator-quote-1",
    quote:
      "For us devotees, this was always the question—we love coffee, but we don't want caffeine. Rich aroma, soulful taste, and perfect for a sattvik lifestyle.",
    context: "Devotee Creator Collaboration",
    image: "/images/creator-2.jpg",
    imageAlt: "Creator sharing review of Vrinda Flavours 100% Caffeine-Free Coffee",
    dateLabel: "Dec 2026",
  },
  {
    id: "creator-quote-2",
    quote:
      "Morning made better with Vrinda Flavours Coffee! Loved the rich aroma and smooth taste.",
    context: "PR & Morning Coffee Feature",
    image: "/images/coffee-hero.jpg",
    imageAlt: "Morning coffee pack and brand card from Vrinda Flavours",
    dateLabel: "Dec 2026",
  },
  {
    id: "creator-quote-3",
    quote:
      "Coffee lover ho? Toh ye healthy coffee alternative ek baar zaroor try karo—ready in minutes with hot milk.",
    context: "Instagram Reel Collaboration",
    image: "/images/creator-1.jpg",
    imageAlt: "Creator holding Vrinda Flavours 100% Caffeine-Free Coffee pouch",
    dateLabel: "Dec 2026",
  },
];
