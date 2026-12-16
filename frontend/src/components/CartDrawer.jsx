import React from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatINR } from "../lib/api";

const CartDrawer = () => {
  const { items, open, setOpen, setQty, remove, subtotal } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            data-testid="cart-overlay"
            className="fixed inset-0 z-[60] bg-walnut/50 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            data-testid="cart-drawer"
            className="fixed top-0 right-0 bottom-0 z-[65] w-full max-w-md bg-cream shadow-2xl flex flex-col"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-cocoa/10">
              <h2 className="font-display text-2xl font-semibold">Your Basket</h2>
              <button data-testid="cart-close-button" onClick={() => setOpen(false)} aria-label="Close cart" className="w-10 h-10 rounded-full hover:bg-parchment flex items-center justify-center">
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div data-testid="cart-empty-state" className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-8">
                <ShoppingBag size={40} className="text-cocoa/30" />
                <p className="font-display text-2xl font-semibold text-cocoa">Your basket is empty</p>
                <p className="text-sm text-cocoa/60">Fill it with saffron, honey and things worth keeping.</p>
                <Link to="/shop" onClick={() => setOpen(false)} data-testid="cart-empty-shop-link" className="mt-2 bg-ink text-cream px-6 py-3 rounded-full text-sm font-semibold tracking-wide hover:bg-saffron transition-colors">
                  Browse the Shop
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {items.map((item) => (
                    <div key={item.id} data-testid={`cart-item-${item.id}`} className="flex gap-4 items-center bg-card rounded-2xl p-3 border border-cocoa/8">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm leading-snug truncate">{item.name}</p>
                        <p className="text-xs text-cocoa/55 mt-0.5">{item.weight} · {formatINR(item.price)}</p>
                        <div className="mt-2 inline-flex items-center gap-3 border border-cocoa/15 rounded-full px-2 py-1">
                          <button data-testid={`cart-item-decrement-${item.id}`} onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease quantity" className="w-6 h-6 flex items-center justify-center hover:text-saffron"><Minus size={13} /></button>
                          <span data-testid={`cart-item-qty-${item.id}`} className="text-sm font-semibold w-4 text-center">{item.qty}</span>
                          <button data-testid={`cart-item-increment-${item.id}`} onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase quantity" className="w-6 h-6 flex items-center justify-center hover:text-saffron"><Plus size={13} /></button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="font-display font-semibold">{formatINR(item.qty * item.price)}</span>
                        <button data-testid={`cart-item-remove-${item.id}`} onClick={() => remove(item.id)} aria-label={`Remove ${item.name}`} className="text-cocoa/40 hover:text-red-600">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-cocoa/10 px-6 py-5 bg-parchment/60">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-cocoa/70">Subtotal</span>
                    <span data-testid="cart-subtotal" className="font-display text-2xl font-semibold">{formatINR(subtotal)}</span>
                  </div>
                  <Link
                    to="/checkout"
                    data-testid="cart-checkout-button"
                    onClick={() => setOpen(false)}
                    className="block w-full text-center bg-ink text-cream py-4 rounded-full font-semibold tracking-wide hover:bg-saffron transition-colors"
                  >
                    Checkout — Pay via UPI
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
