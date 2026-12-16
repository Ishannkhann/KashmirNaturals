import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, ArrowLeft, PackageCheck, Leaf, Mountain } from "lucide-react";
import { toast } from "sonner";
import { api, formatINR } from "../lib/api";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import { FadeUp, Eyebrow } from "../components/Reveal";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const { products } = useStore();

  useEffect(() => {
    setProduct(null);
    setQty(1);
    api.get(`/products/${id}`).then(setProduct).catch(() => setProduct(null));
  }, [id]);

  if (!product) {
    return (
      <div className="pt-40 pb-32 max-w-7xl mx-auto px-5 md:px-10">
        <div className="aspect-[4/3] bg-parchment animate-pulse clip-frame" />
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <Link to="/shop" data-testid="product-back-link" className="inline-flex items-center gap-2 text-sm font-semibold text-cocoa/60 hover:text-saffron transition-colors mb-8">
          <ArrowLeft size={15} /> Back to the shop
        </Link>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <FadeUp>
            <div className="relative overflow-hidden clip-frame bg-parchment aspect-[4/5]">
              <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute top-5 left-5 text-[0.62rem] font-semibold tracking-[0.25em] uppercase bg-cream/90 backdrop-blur px-3 py-1.5 text-cocoa">
                {product.category}
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 data-testid="product-name" className="font-display text-4xl md:text-5xl font-semibold leading-tight">{product.name}</h1>
            <p data-testid="product-weight" className="mt-2 text-sm tracking-widest uppercase text-cocoa/55">{product.weight}</p>
            <p data-testid="product-price" className="mt-5 font-display text-4xl font-semibold text-saffron">{formatINR(product.price)}</p>
            <p data-testid="product-description" className="mt-6 text-cocoa/80 leading-relaxed">{product.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-4 border border-cocoa/20 rounded-full px-4 py-3" data-testid="product-qty-stepper">
                <button data-testid="product-qty-decrement" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="hover:text-saffron"><Minus size={15} /></button>
                <span data-testid="product-qty-value" className="font-semibold w-5 text-center">{qty}</span>
                <button data-testid="product-qty-increment" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity" className="hover:text-saffron"><Plus size={15} /></button>
              </div>
              <button
                data-testid="product-add-to-cart"
                disabled={!product.in_stock}
                onClick={() => { add(product, qty); toast.success(`${product.name} added to your basket`); }}
                className="inline-flex items-center gap-3 bg-ink text-cream px-8 py-4 rounded-full font-semibold tracking-wide hover:bg-saffron transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <ShoppingBag size={17} /> {product.in_stock ? "Add to Basket" : "Out of Stock"}
              </button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cocoa/15 pt-6" data-testid="product-trust-badges">
              {[
                { icon: Mountain, label: "Single origin" },
                { icon: PackageCheck, label: "Packed fresh" },
                { icon: Leaf, label: "Nothing added" },
              ].map((b) => (
                <div key={b.label} className="flex flex-col items-start gap-2">
                  <b.icon size={17} className="text-saffron" />
                  <span className="text-xs font-semibold text-cocoa/70">{b.label}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {related.length > 0 && (
          <section className="mt-24">
            <Eyebrow>Same Shelf</Eyebrow>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold mb-10">You may also like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8" data-testid="related-products">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
