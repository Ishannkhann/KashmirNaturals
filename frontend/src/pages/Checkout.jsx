import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, ArrowRight, Smartphone, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { api, formatINR } from "../lib/api";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import { FadeUp, Eyebrow } from "../components/Reveal";

const Checkout = () => {
  const { items, subtotal, clear } = useCart();
  const { settings } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [order, setOrder] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [paid, setPaid] = useState(false);

  const upiReady = Boolean(settings.upi_id);
  const upiUri = order && upiReady
    ? `upi://pay?pa=${encodeURIComponent(settings.upi_id)}&pn=${encodeURIComponent(settings.payee_name || "Kashmir Naturals")}&am=${order.amount}&cu=INR&tn=${encodeURIComponent(order.order_number)}`
    : "";

  if (paid) {
    return (
      <div className="pt-40 pb-32 max-w-2xl mx-auto px-5 text-center">
        <FadeUp>
          <CheckCircle2 size={56} className="mx-auto text-saffron" />
          <h1 data-testid="order-success-title" className="mt-6 font-display text-4xl md:text-5xl font-semibold">Order received.</h1>
          <p className="mt-4 text-cocoa/70 leading-relaxed">
            Your order <span className="font-semibold text-ink">{order.order_number}</span> is confirmed{upiReady ? " and we're verifying your payment" : ""}.
            We'll call you shortly on {form.phone} to confirm delivery.
          </p>
          <div className="mt-8 inline-block bg-card border border-cocoa/10 rounded-2xl px-8 py-5">
            <p className="text-xs tracking-widest uppercase text-cocoa/50">Order number</p>
            <p data-testid="order-success-number" className="font-display text-2xl font-semibold mt-1">{order.order_number}</p>
          </div>
          <div className="mt-10">
            <Link to="/shop" data-testid="order-success-continue" className="inline-flex items-center gap-2 bg-ink text-cream px-8 py-4 rounded-full font-semibold hover:bg-saffron transition-colors">
              Keep Shopping <ArrowRight size={16} />
            </Link>
          </div>
        </FadeUp>
      </div>
    );
  }

  // Step 2: payment
  if (order) {
    return (
      <div className="pt-32 md:pt-40 pb-24 max-w-2xl mx-auto px-5">
        <FadeUp>
          <Eyebrow>Step 2 of 2</Eyebrow>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold">Pay {formatINR(order.amount)}</h1>
          <p className="mt-3 text-cocoa/70">Order <span className="font-semibold text-ink">{order.order_number}</span> · scan or tap to pay with any UPI app.</p>

          {upiReady ? (
            <div className="mt-10 bg-card border border-cocoa/10 rounded-3xl p-8 md:p-10 flex flex-col items-center" data-testid="upi-payment-panel">
              <div data-testid="upi-qr-code" className="bg-cream p-4 rounded-2xl border border-cocoa/10">
                <QRCodeSVG value={upiUri} size={200} fgColor="#2B1A0C" bgColor="#F7F1E5" />
              </div>
              <p className="mt-5 text-sm text-cocoa/70">Scanning pays <span className="font-semibold text-ink">{settings.payee_name}</span> ({settings.upi_id})</p>
              <a
                href={upiUri}
                data-testid="upi-open-app-button"
                className="mt-6 sm:hidden inline-flex items-center gap-2 bg-saffron text-cream px-8 py-4 rounded-full font-semibold"
              >
                <Smartphone size={17} /> Open UPI App
              </a>
              <button
                data-testid="upi-paid-button"
                onClick={async () => {
                  await api.post(`/orders/${order.id}/claimed`).catch(() => {});
                  setPaid(true);
                }}
                className="mt-8 w-full bg-ink text-cream py-4 rounded-full font-semibold tracking-wide hover:bg-saffron transition-colors"
              >
                I Have Paid — Confirm Order
              </button>
              <p className="mt-4 text-xs text-cocoa/50 flex items-center gap-1.5"><ShieldCheck size={13} /> Payment is verified manually before dispatch.</p>
            </div>
          ) : (
            <div className="mt-10 bg-card border border-cocoa/10 rounded-3xl p-8 text-center" data-testid="upi-not-configured-panel">
              <p className="font-display text-2xl font-semibold">UPI is being set up</p>
              <p className="mt-3 text-cocoa/70 text-sm leading-relaxed">
                Your order {order.order_number} is saved. Call us to pay and confirm — we'll take it from here.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {["+91 9086000046", "+91 9541970797", "+91 9891514797", "+91 6005650016"].map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, "")}`} data-testid={`checkout-phone-${p.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 border border-cocoa/20 rounded-full px-5 py-2.5 text-sm hover:bg-ink hover:text-cream transition-colors">
                    <Phone size={13} /> {p}
                  </a>
                ))}
              </div>
            </div>
          )}
          <button onClick={() => navigate("/shop")} className="mt-8 text-sm text-cocoa/60 hover:text-saffron inline-flex items-center gap-2">
            <ArrowLeft size={14} /> Continue shopping instead
          </button>
        </FadeUp>
      </div>
    );
  }

  // Step 1: details
  if (items.length === 0) {
    return (
      <div className="pt-40 pb-32 max-w-xl mx-auto px-5 text-center">
        <h1 data-testid="checkout-empty-title" className="font-display text-4xl font-semibold">Your basket is empty</h1>
        <p className="mt-3 text-cocoa/60">Add something from the valley first.</p>
        <Link to="/shop" data-testid="checkout-empty-shop-link" className="mt-8 inline-block bg-ink text-cream px-8 py-4 rounded-full font-semibold hover:bg-saffron transition-colors">Go to Shop</Link>
      </div>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setPlacing(true);
    const res = await api.post("/orders", {
      customer: form,
      items: items.map((i) => ({ product_id: i.id, name: i.name, price: i.price, qty: i.qty })),
    });
    setPlacing(false);
    if (!res.ok) { toast.error(res.data.detail || "Could not place the order"); return; }
    setOrder(res.data);
    clear();
    window.scrollTo(0, 0);
  };

  const field = (name, label, props = {}) => (
    <label className="block">
      <span className="text-xs font-semibold tracking-widest uppercase text-cocoa/60">{label}</span>
      <input
        data-testid={`checkout-input-${name}`}
        required={name !== "notes"}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="mt-2 w-full bg-card border border-cocoa/15 rounded-xl px-4 py-3.5 focus:outline-none focus:border-saffron transition-colors"
        {...props}
      />
    </label>
  );

  return (
    <div className="pt-32 md:pt-40 pb-24 max-w-6xl mx-auto px-5 md:px-10">
      <FadeUp>
        <Eyebrow>Step 1 of 2</Eyebrow>
        <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold">Delivery details</h1>
      </FadeUp>

      <div className="mt-12 grid md:grid-cols-[1fr_400px] gap-10">
        <FadeUp delay={0.08}>
          <form onSubmit={submit} data-testid="checkout-form" className="space-y-5">
            {field("name", "Full Name", { placeholder: "Your name" })}
            {field("phone", "Phone", { placeholder: "10-digit mobile", type: "tel", pattern: "[0-9+\\-\\s]{8,15}" })}
            {field("address", "Delivery Address", { placeholder: "House, lane, area, city, PIN" })}
            {field("notes", "Notes (optional)", { placeholder: "Landmark, delivery time…" })}
            <button
              type="submit"
              data-testid="checkout-place-order-button"
              disabled={placing}
              className="w-full bg-ink text-cream py-4 rounded-full font-semibold tracking-wide hover:bg-saffron transition-colors disabled:opacity-50"
            >
              {placing ? "Placing order…" : `Continue to UPI Payment — ${formatINR(subtotal)}`}
            </button>
          </form>
        </FadeUp>

        <FadeUp delay={0.16}>
          <div data-testid="order-summary" className="bg-card border border-cocoa/10 rounded-3xl p-7 sticky top-28">
            <h2 className="font-display text-2xl font-semibold mb-5">Order Summary</h2>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {items.map((i) => (
                <div key={i.id} className="flex items-center gap-3">
                  <img src={i.image} alt={i.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{i.name}</p>
                    <p className="text-xs text-cocoa/55">{i.qty} × {formatINR(i.price)}</p>
                  </div>
                  <span className="text-sm font-semibold">{formatINR(i.qty * i.price)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-5 border-t border-cocoa/10 flex items-center justify-between">
              <span className="text-cocoa/70">Total</span>
              <span data-testid="order-summary-total" className="font-display text-2xl font-semibold text-saffron">{formatINR(subtotal)}</span>
            </div>
            <p className="mt-4 text-xs text-cocoa/50 leading-relaxed">Delivery across Srinagar and shipping nationwide — charges, if any, confirmed on call.</p>
          </div>
        </FadeUp>
      </div>
    </div>
  );
};

export default Checkout;
