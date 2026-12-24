/**
 * NOTE FOR PRE-LAUNCH LEGAL / FSSAI REVIEW:
 * Claims such as "100% Pure", "100% Caffeine-Free", and "Healthy"
 * must be verified against physical product labels, lab test reports,
 * and FSSAI Advertising & Claims Regulations before going live.
 */

export type ProductSlug = "coffee" | "magic-masala" | "pure-combo";

export interface ProductGalleryItem {
  id: string;
  type: "photo" | "mockup-masala" | "mockup-combo" | "mockup-label";
  src?: string;
  alt: string;
  caption: string;
}

export interface ProductSpec {
  label: string;
  value: string;
  isPending?: boolean;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: ProductSlug;
  slug: ProductSlug;
  name: string;
  shortName: string;
  badge: string;
  price: number;
  mrp?: number;
  savingsText?: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  howToPrepareTitle: string;
  howToPrepareSteps: string[];
  gallery: ProductGalleryItem[];
  specs: ProductSpec[];
  faqs: ProductFAQ[];
  whatsappPrefill: string;
  isCombo?: boolean;
}

export const PRODUCTS: Record<ProductSlug, Product> = {
  coffee: {
    id: "coffee",
    slug: "coffee",
    name: "Vrinda Flavours 100% Caffeine-Free Coffee",
    shortName: "100% Caffeine-Free Coffee",
    badge: "Bestseller",
    price: 219,
    shortDescription:
      "Roasted Himalayan chicory root blend. Prebiotic, plant-based, and ready in minutes with hot milk.",
    longDescription:
      "Experience the comforting, rich aroma of freshly brewed coffee without a trace of caffeine. Crafted from roasted Himalayan chicory root, our plant-based, prebiotic blend is designed for devotees, families, and anyone seeking a calm, jitter-free cup—morning, evening, or even before bedtime.",
    highlights: [
      "100% Caffeine-Free & Zero Jitters",
      "Roasted Himalayan Chicory Root",
      "Prebiotic & Plant-Based",
      "Bhog & Prasadam Friendly",
    ],
    howToPrepareTitle: "How to Prepare (3 Simple Steps)",
    howToPrepareSteps: [
      "Add 1 teaspoon of Vrinda Flavours 100% Caffeine-Free Coffee to a cup.",
      "Pour hot milk (or water) and add sugar or jaggery to taste.",
      "Stir well and enjoy a rich, aromatic, caffeine-free cup in minutes.",
    ],
    gallery: [
      {
        id: "coffee-1",
        type: "photo",
        src: "/images/coffee-hero.jpg",
        alt: "Vrinda Flavours 100% Caffeine-Free Coffee pouch with brand card in sunlight",
        caption: "Signature Pouch & Brand Card",
      },
      {
        id: "coffee-2",
        type: "photo",
        src: "/images/coffee-lifestyle-cup.jpg",
        alt: "Steaming cup of Vrinda Flavours Caffeine-Free Coffee with brand card",
        caption: "Rich, Frothy Cup in Minutes",
      },
      {
        id: "coffee-3",
        type: "photo",
        src: "/images/coffee-tray.jpg",
        alt: "Vrinda Flavours Coffee pouch served on tray with cup",
        caption: "Ready for Morning or Evening Seva",
      },
      {
        id: "coffee-4",
        type: "photo",
        src: "/images/coffee-pouch-hand.jpg",
        alt: "Close-up of Vrinda Flavours 100% Caffeine-Free Coffee pouch",
        caption: "Front Packaging Detail",
      },
      {
        id: "coffee-5",
        type: "mockup-label",
        alt: "Nutrition and Ingredients Label Preview",
        caption: "Back Label & Specs (Pending Client Final Print)",
      },
    ],
    specs: [
      { label: "Key Ingredient", value: "100% Roasted Chicory Root (Confirm full label with client)" },
      { label: "Net Weight", value: "Pending client label", isPending: true },
      { label: "Shelf Life", value: "Pending client label", isPending: true },
      { label: "Nutrition Panel", value: "Pending client label", isPending: true },
      { label: "Manufacturer Address", value: "Pending client label", isPending: true },
      { label: "Dietary Suitability", value: "100% Vegetarian · No Onion & No Garlic · Caffeine-Free" },
    ],
    faqs: [
      {
        question: "Does it actually taste like coffee?",
        answer:
          "Yes—it delivers a smooth, roasted coffee-like aroma and soulful taste using 100% plant-based chicory root, with zero caffeine.",
      },
      {
        question: "Can I offer this in Bhog Seva?",
        answer:
          "Yes, it is 100% caffeine-free and crafted specifically for a sattvik, devotee lifestyle.",
      },
      {
        question: "Can I drink it at night?",
        answer:
          "Yes, because there is zero caffeine, it won't cause jitters or disturb your sleep.",
      },
    ],
    whatsappPrefill:
      "Hare Krishna! I would like to order Vrinda Flavours 100% Caffeine-Free Coffee (₹219).",
  },
  "magic-masala": {
    id: "magic-masala",
    slug: "magic-masala",
    name: "Vrinda Flavours Magic Masala",
    shortName: "Sattvik Magic Masala",
    badge: "Sattvik Kitchen Essential",
    price: 219,
    shortDescription:
      "100% onion-free and garlic-free everyday spice blend that brings rich, authentic flavour to daily sabzis and prasadam.",
    longDescription:
      "Elevate everyday sattvik cooking without compromising on purity. Vrinda Flavours Magic Masala is a thoughtfully balanced, 100% no-onion, no-garlic spice blend crafted for daily prasadam, Jain kitchens, sabzis, dals, paneer dishes, and snacks.",
    highlights: [
      "100% No Onion & No Garlic",
      "Jain & Vaishnav Kitchen Friendly",
      "Balanced Everyday Aroma & Flavour",
      "Crafted for Daily Prasadam",
    ],
    howToPrepareTitle: "How to Use in Your Sattvik Kitchen",
    howToPrepareSteps: [
      "Sprinkle ½ to 1 teaspoon of Vrinda Flavours Magic Masala into sabzis, dals, or paneer dishes while cooking.",
      "Toss a pinch over roasted snacks, parathas, or khichdi for an instant flavour lift.",
      "Store in a cool, dry place with the lid tightly sealed to lock in natural aroma.",
    ],
    gallery: [
      {
        id: "masala-1",
        type: "mockup-masala",
        alt: "Vrinda Flavours Magic Masala jar studio mockup",
        caption: "Studio Mockup (Swap with final jar photo)",
      },
      {
        id: "masala-2",
        type: "mockup-label",
        alt: "Magic Masala Back Label & Ingredients Preview",
        caption: "Back Label & Specs (Pending Client Final Print)",
      },
    ],
    specs: [
      { label: "Formulation", value: "100% No Onion, No Garlic Spice Blend" },
      { label: "Exact Spice List", value: "Pending client label", isPending: true },
      { label: "Net Weight", value: "Pending client label", isPending: true },
      { label: "Shelf Life", value: "Pending client label", isPending: true },
      { label: "Nutrition Panel", value: "Pending client label", isPending: true },
      { label: "Manufacturer Address", value: "Pending client label", isPending: true },
    ],
    faqs: [
      {
        question: "Is it 100% free of onion and garlic?",
        answer:
          "Yes—zero onion, zero garlic, and suitable for Jain and Vaishnav kitchens.",
      },
      {
        question: "Does it contain artificial preservatives?",
        answer:
          "Pending client label confirmation—exact clean-label preservative & additive declaration will be printed on the final pack before live launch.",
      },
      {
        question: "What dishes can I use Magic Masala in?",
        answer:
          "It pairs wonderfully with everyday sabzis, dals, paneer curries, stuffed parathas, poha, and evening snacks.",
      },
    ],
    whatsappPrefill:
      "Hare Krishna! I would like to order Vrinda Flavours Magic Masala (₹219).",
  },
  "pure-combo": {
    id: "pure-combo",
    slug: "pure-combo",
    name: "The Pure Kitchen Combo",
    shortName: "The Pure Kitchen Combo",
    badge: "Save ₹39 + Free Shipping",
    price: 399,
    mrp: 438,
    savingsText: "Save ₹39",
    isCombo: true,
    shortDescription:
      "1 jar of 100% Caffeine-Free Coffee + 1 jar of Sattvik Magic Masala together. Ideal for daily prasadam, work breaks, and family dinners.",
    longDescription:
      "Complete your sattvik kitchen with both Vrinda Flavours essentials in one value bundle. Includes 1 pack of 100% Caffeine-Free Coffee and 1 jar of 100% No-Onion, No-Garlic Magic Masala—plus automatic Free Shipping across India.",
    highlights: [
      "Includes 1 Coffee + 1 Magic Masala",
      "Save ₹39 vs Buying Separately (MRP ₹438)",
      "Unlocks Free PAN India Shipping",
      "Ideal Gift for Devotee Families",
    ],
    howToPrepareTitle: "Two Rituals, One Pure Kitchen",
    howToPrepareSteps: [
      "Morning & Evening: Stir 1 tsp of 100% Caffeine-Free Coffee into hot milk for a calm, jitter-free brew.",
      "Lunch & Dinner: Sprinkle ½ to 1 tsp of Magic Masala into sabzis, dals, or parathas for authentic sattvik flavour.",
      "Bhog Seva Ready: Both essentials are crafted without caffeine, onion, or garlic.",
    ],
    gallery: [
      {
        id: "combo-1",
        type: "mockup-combo",
        alt: "The Pure Kitchen Combo dual pack studio mockup",
        caption: "Combo Studio Mockup (Swap with final dual photo)",
      },
      {
        id: "combo-2",
        type: "photo",
        src: "/images/coffee-hero.jpg",
        alt: "Vrinda Flavours 100% Caffeine-Free Coffee included in combo",
        caption: "Includes: 100% Caffeine-Free Coffee",
      },
      {
        id: "combo-3",
        type: "mockup-masala",
        alt: "Vrinda Flavours Magic Masala included in combo",
        caption: "Includes: Sattvik Magic Masala",
      },
    ],
    specs: [
      { label: "Bundle Contents", value: "1 × Caffeine-Free Coffee + 1 × Magic Masala" },
      { label: "Combined Net Weight", value: "Pending client label", isPending: true },
      { label: "Shelf Life", value: "Pending client label", isPending: true },
      { label: "Shipping", value: "Free PAN India Delivery (Threshold ₹399 met)" },
      { label: "Coupon Note", value: "Already combo-discounted (KRISHNA10 applies to single packs only)" },
    ],
    faqs: [
      {
        question: "Why doesn't KRISHNA10 apply to the Pure Kitchen Combo?",
        answer:
          "The Pure Kitchen Combo is already discounted from ₹438 to ₹399 (saving ₹39) and unlocks Free Shipping. Coupon KRISHNA10 applies to individual packs.",
      },
      {
        question: "Can I gift this combo to a devotee family?",
        answer:
          "Yes! It makes a thoughtful, sattvik housewarming or festival gift. For larger temple or festive orders, visit our Bulk & Gifting page.",
      },
    ],
    whatsappPrefill:
      "Hare Krishna! I would like to order The Pure Kitchen Combo (1 Coffee + 1 Magic Masala) at ₹399.",
  },
};

export const PRODUCT_LIST: Product[] = [
  PRODUCTS.coffee,
  PRODUCTS["magic-masala"],
  PRODUCTS["pure-combo"],
];
