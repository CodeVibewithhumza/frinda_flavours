import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Package, Search, Truck } from "lucide-react";
import { useCart } from "../context/useCart";

const STAGES = [
  { label: "Order Confirmed", desc: "Received with gratitude" },
  { label: "Packed with Care", desc: "Sattvik quality & seal check" },
  { label: "In Transit (Shiprocket)", desc: "Dispatched via PAN India courier" },
  { label: "Delivered", desc: "Handed over at your doorstep" },
];

export const TrackOrderPage: React.FC = () => {
  const { demoOrders, findDemoOrder } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramId = searchParams.get("id") || "VF-DEMO-1001";

  const [queryId, setQueryId] = useState(paramId);
  const activeOrder = findDemoOrder(paramId);
  const notFound = !activeOrder;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = queryId.trim().toUpperCase();
    if (cleaned) {
      setSearchParams({ id: cleaned });
    }
  };

  const quickSelect = (id: string) => {
    setQueryId(id);
    setSearchParams({ id });
  };

  return (
    <div className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-parchment px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber ring-1 ring-sage/40">
            <Truck className="h-3.5 w-3.5" />
            Order Tracking (Demo)
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-forest sm:text-4xl">
            Track Your Vrinda Flavours Order
          </h1>
          <p className="mt-2 text-sm text-charcoal/80">
            Enter your demo Order ID below or tap a recent order chip to view its
            shipping milestone timeline.
          </p>
        </div>

        <form onSubmit={handleLookup} className="mt-8 flex gap-2">
          <input
            type="text"
            value={queryId}
            onChange={(e) => setQueryId(e.target.value)}
            placeholder="Enter Order ID (e.g. VF-DEMO-1001)"
            aria-label="Order ID"
            className="flex-1 rounded-2xl border border-sage/50 bg-parchment/40 px-4 py-3 text-sm uppercase text-charcoal focus:border-forest focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-2xl bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-amber"
          >
            <Search className="h-4 w-4" />
            Track
          </button>
        </form>

        {/* Clickable sample / recent order chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-charcoal/70">Available Demo Orders:</span>
          {demoOrders.slice(0, 4).map((o) => (
            <button
              key={o.orderId}
              type="button"
              onClick={() => quickSelect(o.orderId)}
              className={`rounded-full px-3 py-1 font-mono font-semibold transition ${
                activeOrder?.orderId === o.orderId
                  ? "bg-forest text-cream"
                  : "bg-parchment text-forest hover:bg-sage/30"
              }`}
            >
              {o.orderId}
            </button>
          ))}
        </div>

        {notFound && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-center text-sm text-red-800">
            No demo order found for <strong>{paramId}</strong>. Try{" "}
            <button
              type="button"
              onClick={() => quickSelect("VF-DEMO-1001")}
              className="font-bold underline"
            >
              VF-DEMO-1001
            </button>{" "}
            or place a simulated order from the Cart Drawer.
          </div>
        )}

        {activeOrder && (
          <div className="mt-8 rounded-3xl border border-sage/40 bg-parchment/60 p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sage/30 pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-charcoal/65">
                  Order ID
                </p>
                <p className="font-mono text-xl font-bold text-forest">
                  {activeOrder.orderId}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-charcoal/70">
                  {activeOrder.customerName} · {activeOrder.city}
                </p>
                <p className="mt-0.5 text-sm font-bold text-forest">
                  Total: ₹{activeOrder.total} ({activeOrder.paymentMethod})
                </p>
              </div>
            </div>

            {/* Milestone Timeline */}
            <div className="mt-6 space-y-5">
              {STAGES.map((stage, idx) => {
                const isDone = idx <= activeOrder.currentStage;
                return (
                  <div key={stage.label} className="flex items-start gap-4">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isDone
                          ? "bg-forest text-cream"
                          : "border border-sage bg-cream text-charcoal/40"
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Package className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          isDone ? "text-forest" : "text-charcoal/55"
                        }`}
                      >
                        {stage.label}
                      </p>
                      <p className="text-xs text-charcoal/70">{stage.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Items Summary */}
            <div className="mt-7 rounded-2xl border border-sage/30 bg-cream p-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-forest">
                Items in This Shipment
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm text-charcoal/85">
                {activeOrder.items.map((item) => (
                  <li key={item.slug} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      ₹{item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
