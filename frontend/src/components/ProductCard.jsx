import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatINR } from "../lib/api";
import { Plus } from "lucide-react";

const ProductCard = ({ product, index = 0 }) => {
  const { add } = useCart();
  const navigate = useNavigate();

  return (
    <div
      data-testid={`product-card-${product.id}`}
      className="group cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative overflow-hidden bg-parchment clip-frame aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="spotlight-img absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-walnut/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute top-4 left-4 text-[0.6rem] font-semibold tracking-[0.25em] uppercase bg-cream/90 backdrop-blur px-3 py-1.5 text-cocoa">
          {product.category}
        </span>
        <button
          data-testid={`quick-add-${product.id}`}
          onClick={(e) => { e.stopPropagation(); add(product); }}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-cream text-ink flex items-center justify-center shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-saffron hover:text-cream"
        >
          <Plus size={18} strokeWidth={2.2} />
        </button>
      </div>
      <div className="pt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-saffron transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-cocoa/60 mt-1 tracking-wide">{product.weight}</p>
        </div>
        <p className="font-display text-xl font-semibold text-saffron whitespace-nowrap">{formatINR(product.price)}</p>
      </div>
    </div>
  );
};

export default ProductCard;
