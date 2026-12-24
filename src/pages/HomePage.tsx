import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  Flower2,
  Leaf,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import { buildWhatsAppUrl } from "../config/brand";
import { useCart } from "../context/useCart";
import { PRODUCTS } from "../data/products";
import { CREATOR_TESTIMONIALS } from "../data/testimonials";
import { MandalaWatermark } from "../components/MandalaWatermark";
import { ProductVisual } from "../components/ProductVisual";

export const HomePage: React.FC = () => {
  const { addToCart } = useCart();

  const coffee = PRODUCTS.coffee;
  const masala = PRODUCTS["magic-masala"];
  const combo = PRODUCTS["pure-combo"];

  const scrollToShop = () => {
    document
      .getElementById("shop-essentials")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="overflow-x-hidden">
      {/* Section 3: Split Hero Section (Above the fold on mobile & desktop) */}
      <section className="relative overflow-hidden bg-cream">
        <MandalaWatermark className="absolute -right-24 -top-20 h-[420px] w-[420px] sm:h-[540px] sm:w-[540px]" />
        <MandalaWatermark className="absolute -bottom-32 -left-24 h-[360px] w-[360px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Hero Visual first on mobile? Keep copy concise and image visible above fold on mobile */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/50 bg-parchment px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
              <Sparkles className="h-3.5 w-3.5 text-amber" />
              Sattvik · Bhog Seva Friendly · 100% Pure
            </span>

            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-forest sm:text-5xl lg:text-[3.25rem]">
              Pure Food. Pure Flavour. Pure Intent.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/85 sm:text-base">
              Experience the rich aroma of 100% caffeine-free Himalayan chicory
              coffee and the authentic taste of no-onion, no-garlic Magic
              Masala—crafted with devotion for your daily prasadam and sattvik
              kitchen.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={scrollToShop}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream shadow-sm transition hover:bg-amber"
              >
                <ShoppingBag className="h-4 w-4" />
                Shop Now
              </button>

              <a
                href={buildWhatsAppUrl(
                  "Hare Krishna! I would like to explore and order Vrinda Flavours products."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest bg-cream px-6 py-3.5 text-sm font-semibold text-forest transition hover:bg-parchment"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-sage/40 bg-parchment shadow-[0_24px_48px_-16px_rgba(31,78,70,0.18)] sm:aspect-[16/11] lg:aspect-[5/4]">
                <img
                  src="/images/coffee-hero.jpg"
                  alt="Vrinda Flavours 100% Caffeine-Free Coffee pouch with brand card"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Floating subtle preview card */}
              <div className="absolute -bottom-3 left-4 right-4 flex items-center justify-between rounded-2xl border border-sage/40 bg-cream/95 px-4 py-2.5 shadow-md backdrop-blur-sm sm:left-6 sm:right-auto sm:gap-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber">
                    Bestseller Duo
                  </p>
                  <p className="font-display text-sm font-bold text-forest">
                    Coffee + Magic Masala
                  </p>
                </div>
                <Link
                  to="/product/pure-combo"
                  className="rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-cream transition hover:bg-amber"
                >
                  ₹399 · Save ₹39
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: The Sattvik Promise Strip (4-Column Icon Bar) */}
      <section className="border-y border-sage/30 bg-parchment/75">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-forest">
                100% No Onion &amp; No Garlic
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-charcoal/75">
                Pure sattvik &amp; Jain-friendly formulations.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
              <Coffee className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-forest">
                100% Caffeine-Free
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-charcoal/75">
                Enjoy rich coffee taste any time of day with zero jitters.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
              <Flower2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-forest">
                Bhog &amp; Prasadam Safe
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-charcoal/75">
                Crafted with purity for daily offerings and Ekadashi kitchens.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest/10 text-forest">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-forest">
                PAN India Delivery
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-charcoal/75">
                Carefully packed jars delivered right to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Shop Our Essentials (2-Column Product Showcase) */}
      <section id="shop-essentials" className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
              Crafted with Devotion
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-forest sm:text-4xl">
              Shop Our Essentials
            </h2>
            <p className="mt-3 text-sm text-charcoal/80 sm:text-base">
              Two everyday sattvik staples designed for purity, aroma, and
              mindful nourishment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {[coffee, masala].map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-sage/35 bg-parchment/60 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="relative aspect-[4/3] overflow-hidden bg-parchment"
                >
                  <ProductVisual
                    item={product.gallery[0]}
                    className="transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-amber px-3 py-1 text-xs font-bold text-cream shadow-xs">
                    {product.badge}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/product/${product.slug}`}>
                      <h3 className="font-display text-xl font-bold text-forest transition group-hover:text-amber sm:text-2xl">
                        {product.name}
                      </h3>
                    </Link>
                    <span className="shrink-0 font-display text-xl font-bold text-forest">
                      ₹{product.price}
                    </span>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/80">
                    {product.shortDescription}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => addToCart(product.slug, 1, true)}
                      className="flex-1 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-amber"
                    >
                      Add to Cart
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-forest/30 bg-cream px-5 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-parchment"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: The Pure Kitchen Combo (AOV Booster Banner) */}
      <section className="bg-parchment py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-sage/40 bg-cream p-6 shadow-md sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-sage/30">
                <ProductVisual item={combo.gallery[0]} />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber">
                Best Value · Save ₹39 + Free Shipping
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-forest sm:text-4xl">
                Complete Your Sattvik Kitchen — Save on the Combo
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                Get 1 jar of 100% Caffeine-Free Coffee + 1 jar of Sattvik Magic
                Masala together. Ideal for daily prasadam, work breaks, and
                family dinners.
              </p>

              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-forest">
                  ₹{combo.price}
                </span>
                <span className="text-lg text-charcoal/50 line-through">
                  ₹{combo.mrp}
                </span>
                <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest">
                  Free Shipping on Combo
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => addToCart("pure-combo", 1, true)}
                  className="rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-cream shadow-sm transition hover:bg-amber"
                >
                  Add Pure Combo to Cart
                </button>
                <Link
                  to="/product/pure-combo"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-forest/30 px-6 py-3.5 text-sm font-semibold text-forest transition hover:bg-parchment"
                >
                  Explore Combo Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Why Switch to Vrinda Chicory Coffee? (3-Column Education Block) */}
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
              Mindful Rituals
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-forest sm:text-4xl">
              Why Switch to Vrinda Chicory Coffee?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Pure Himalayan Roots",
                body: "100% plant-based roasted chicory root—no synthetic caffeine, no artificial fillers.",
              },
              {
                num: "02",
                title: "Gut-Friendly & Prebiotic",
                body: "Naturally supports digestion while giving you the comforting warmth and aroma of real coffee.",
              },
              {
                num: "03",
                title: "Anytime, Even Bedtime",
                body: "Perfect for morning routines, work breaks, evening relaxation, and late-night cravings without disturbing your sleep.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-3xl border border-sage/35 bg-parchment/60 p-7"
              >
                <span className="font-display text-3xl font-bold text-amber">
                  {item.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Community & Creator Love (Horizontal Scroll Strip) */}
      <section className="bg-parchment py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
                December 2026 Collaborations
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-forest sm:text-4xl">
                Community &amp; Creator Love
              </h2>
            </div>
            <p className="text-xs text-charcoal/70">
              Authentic words from our devotee &amp; creator community on Instagram
            </p>
          </div>

          <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {CREATOR_TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="flex w-[85vw] max-w-sm shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-sage/40 bg-cream shadow-sm sm:w-96"
              >
                {t.image && (
                  <div className="aspect-[16/10] overflow-hidden bg-parchment">
                    <img
                      src={t.image}
                      alt={t.imageAlt || "Vrinda Flavours creator feature"}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <blockquote className="font-display text-base italic leading-relaxed text-forest">
                    “{t.quote}”
                  </blockquote>
                  <div className="mt-5 flex items-center justify-between border-t border-sage/25 pt-3 text-xs text-charcoal/70">
                    <span className="font-semibold text-forest">{t.context}</span>
                    <span>{t.dateLabel}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Our Sacred Beginning (Mini About Preview) */}
      <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
        <MandalaWatermark className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
            Our Sacred Beginning
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-forest sm:text-4xl">
            Where Tradition Meets Taste
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
            What started as a small idea in our hearts—to bring pure, authentic
            flavours to the devotee community—has blossomed with the divine
            blessings of <em>Sri Sri Radha Shyamsundar</em> and{" "}
            <em>Sri Jagannath Baladeva Subhadra Maiya</em>. Every jar is made
            with pure intent for your daily prasadam and sattvik lifestyle.
          </p>
          <Link
            to="/our-story"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-forest bg-cream px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream"
          >
            Read Our Full Story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
