import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import { FadeUp, Eyebrow } from "../components/Reveal";

const Shop = () => {
  const { products, categories, loading } = useStore();
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "All";

  const filtered = useMemo(
    () => (cat === "All" ? products : products.filter((p) => p.category === cat)),
    [products, cat]
  );

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <FadeUp>
          <Eyebrow>The Shop</Eyebrow>
          <h1 data-testid="shop-title" className="mt-4 font-display text-5xl md:text-7xl font-semibold">
            {cat === "All" ? <>Everything, <span className="italic text-saffron">fresh.</span></> : cat}
          </h1>
          <p data-testid="shop-count" className="mt-3 text-sm text-cocoa/60 tracking-wide">
            {loading ? "Loading the shelves…" : `${filtered.length} ${filtered.length === 1 ? "item" : "items"}${cat !== "All" ? " in this shelf" : " across the valley pantry"}`}
          </p>
        </FadeUp>

        <div className="mt-8 flex gap-2.5 overflow-x-auto no-scrollbar pb-2 -mx-5 px-5 md:mx-0 md:px-0" data-testid="shop-category-pills">
          {["All", ...categories.map((c) => c.name)].map((c) => (
            <button
              key={c}
              data-testid={`shop-pill-${c.toLowerCase().replace(/[^a-z]/g, "-")}`}
              onClick={() => setParams(c === "All" ? {} : { cat: c })}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                cat === c ? "bg-ink text-cream border-ink" : "bg-card text-cocoa border-cocoa/15 hover:border-saffron hover:text-saffron"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-parchment animate-pulse clip-frame" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="mt-16 text-center text-cocoa/60 font-display text-2xl italic">This shelf is being restocked.</p>
        ) : (
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8" data-testid="shop-grid">
            {filtered.map((p, i) => (
              <FadeUp key={p.id} delay={Math.min(i, 7) * 0.05}>
                <ProductCard product={p} index={i} />
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
