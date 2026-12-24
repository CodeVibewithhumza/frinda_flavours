import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Heart, Sparkles } from "lucide-react";
import { MandalaWatermark } from "../components/MandalaWatermark";

const TIMELINE = [
  {
    date: "September 2026",
    title: "Early Teasers & Sattvik Vision",
    description:
      "First teasers shared with the community—planted around one clear promise: pure, no-onion, no-garlic, caffeine-free flavours for everyday devotee kitchens.",
  },
  {
    date: "November 5, 2026",
    title: "Sacred Launch Day",
    description:
      "With the divine blessings of Sri Sri Radha Shyamsundar and Sri Jagannath Baladeva Subhadra Maiya, Vrinda Flavours officially launched 100% Caffeine-Free Coffee and Sattvik Magic Masala.",
  },
  {
    date: "December 2026",
    title: "Devotee & Creator Community",
    description:
      "Devotee creators and home cooks across India shared morning coffee rituals, bhog seva preparations, and honest reviews on Instagram.",
  },
];

export const OurStoryPage: React.FC = () => {
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-sage/30 bg-parchment/60 py-14 sm:py-20">
        <MandalaWatermark className="absolute -right-24 -top-24 h-[420px] w-[420px]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber ring-1 ring-sage/40">
            <Sparkles className="h-3.5 w-3.5" />
            Our Sacred Beginning
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-forest sm:text-5xl">
            Where Tradition Meets Taste
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-charcoal/85 sm:text-base">
            What started as a small idea in our hearts—with the desire to bring
            something meaningful and pure to the devotee community—has travelled
            from a humble prayer to kitchens across India.
          </p>
        </div>
      </section>

      {/* Narrative + Image */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-sage/40 bg-parchment shadow-md">
              <img
                src="/images/launch-teaser.jpg"
                alt="Vrinda Flavours Save the Date 05 11 26 Launch Card"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber">
              <Heart className="h-4 w-4" />
              November 5, 2026 Launch Note
            </div>
            <h2 className="font-display text-2xl font-bold text-forest sm:text-3xl">
              From a Small Idea to the Lotus Feet of the Lords
            </h2>
            <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
              With the divine blessings of{" "}
              <strong className="text-forest">Sri Sri Radha Shyamsundar</strong>{" "}
              and{" "}
              <strong className="text-forest">
                Sri Jagannath Baladeva Subhadra Maiya
              </strong>
              , Vrinda Flavours was born to serve households that value sattvik
              purity without sacrificing everyday warmth and taste.
            </p>
            <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
              Whether it is your Ekadashi preparations, your daily prasadam, or
              a quiet evening cup of chicory coffee after work, every jar is
              crafted with pure intent—zero caffeine, zero onion, zero garlic.
            </p>

            <div className="pt-2">
              <Link
                to="/product/pure-combo"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition hover:bg-amber"
              >
                Explore The Pure Kitchen Combo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-sage/30 bg-parchment/60 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-center font-display text-2xl font-bold text-forest sm:text-3xl">
            Our Journey So Far
          </h2>

          <div className="mt-10 space-y-6">
            {TIMELINE.map((item) => (
              <div
                key={item.date}
                className="flex flex-col gap-3 rounded-3xl border border-sage/35 bg-cream p-6 shadow-xs sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest/10 px-3.5 py-1.5 text-xs font-bold text-forest">
                  <Calendar className="h-3.5 w-3.5 text-amber" />
                  {item.date}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
