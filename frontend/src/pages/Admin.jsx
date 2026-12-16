import React, { useEffect, useState } from "react";
import { Lock, Package, Settings2, LogOut, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { api, formatINR } from "../lib/api";
import { FadeUp, Eyebrow } from "../components/Reveal";

const STATUSES = ["pending", "claimed", "confirmed", "shipped", "delivered", "cancelled"];
const STATUS_COLORS = {
  pending: "bg-amber-100 text-amber-800",
  claimed: "bg-blue-100 text-blue-800",
  confirmed: "bg-emerald-100 text-emerald-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-700",
};

const Admin = () => {
  const [token, setToken] = useState(() => localStorage.getItem("kn_admin_token") || "");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({ upi_id: "", payee_name: "" });

  const authed = Boolean(token);

  const loadAll = async (t) => {
    const [o, p, s] = await Promise.all([
      fetch(`${process.env.REACT_APP_BACKEND_URL}/api/admin/orders`, { headers: { Authorization: `Bearer ${t}` } }).then((r) => (r.ok ? r.json() : [])),
      fetch(`${process.env.REACT_APP_BACKEND_URL}/api/products`).then((r) => r.json()),
      fetch(`${process.env.REACT_APP_BACKEND_URL}/api/settings`).then((r) => r.json()),
    ]);
    setOrders(o);
    setProducts(p);
    setSettings({ upi_id: s.upi_id || "", payee_name: s.payee_name || "" });
  };

  useEffect(() => { if (authed) loadAll(token).catch(() => {}); }, [authed, token]);

  if (!authed) {
    return (
      <div className="pt-40 pb-32 max-w-md mx-auto px-5">
        <FadeUp>
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-walnut text-cream flex items-center justify-center"><Lock size={20} /></div>
            <h1 data-testid="admin-login-title" className="mt-5 font-display text-4xl font-semibold">Store Admin</h1>
            <p className="mt-2 text-sm text-cocoa/60">Enter the admin password to manage orders and products.</p>
          </div>
          <form
            data-testid="admin-login-form"
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await api.post("/admin/login", { password });
              if (!res.ok) { toast.error("Wrong password"); return; }
              localStorage.setItem("kn_admin_token", res.data.token);
              setToken(res.data.token);
            }}
            className="mt-8 space-y-4"
          >
            <input
              data-testid="admin-password-input"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="w-full bg-card border border-cocoa/15 rounded-xl px-4 py-3.5 focus:outline-none focus:border-saffron"
            />
            <button type="submit" data-testid="admin-login-button" className="w-full bg-ink text-cream py-4 rounded-full font-semibold hover:bg-saffron transition-colors">
              Sign In
            </button>
          </form>
        </FadeUp>
      </div>
    );
  }

  const setStatus = async (oid, status) => {
    const ok = await api.patch(`/admin/orders/${oid}`, { status }, token);
    if (ok) {
      setOrders((prev) => prev.map((o) => (o.id === oid ? { ...o, status } : o)));
      toast.success("Order updated");
    }
  };

  const saveProduct = async (pid, patch) => {
    const ok = await api.patch(`/admin/products/${pid}`, patch, token);
    if (ok) {
      setProducts((prev) => prev.map((p) => (p.id === pid ? { ...p, ...patch } : p)));
      toast.success("Product updated");
    }
  };

  return (
    <div className="pt-28 md:pt-36 pb-24 max-w-6xl mx-auto px-5 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Eyebrow>Back of House</Eyebrow>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-semibold">Admin Dashboard</h1>
        </div>
        <div className="flex items-center gap-2">
          <button data-testid="admin-refresh-button" onClick={() => loadAll(token)} className="inline-flex items-center gap-2 border border-cocoa/20 rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-ink hover:text-cream transition-colors">
            <RefreshCw size={14} /> Refresh
          </button>
          <button
            data-testid="admin-logout-button"
            onClick={() => { localStorage.removeItem("kn_admin_token"); setToken(""); }}
            className="inline-flex items-center gap-2 border border-cocoa/20 rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-red-600 hover:text-cream hover:border-red-600 transition-colors"
          >
            <LogOut size={14} /> Log out
          </button>
        </div>
      </div>

      <div className="mt-8 flex gap-2 border-b border-cocoa/15">
        {[
          { id: "orders", label: "Orders", icon: Package },
          { id: "products", label: "Products", icon: Package },
          { id: "settings", label: "Settings", icon: Settings2 },
        ].map((t) => (
          <button
            key={t.id}
            data-testid={`admin-tab-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 -mb-px transition-colors ${tab === t.id ? "border-saffron text-saffron" : "border-transparent text-cocoa/60 hover:text-ink"}`}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {tab === "orders" && (
        <div data-testid="admin-orders-list" className="mt-8 space-y-4">
          {orders.length === 0 && <p className="text-cocoa/60 text-center py-16 font-display text-2xl italic">No orders yet.</p>}
          {orders.map((o) => (
            <div key={o.id} data-testid={`admin-order-${o.order_number}`} className="bg-card border border-cocoa/10 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{o.order_number}
                    <span className={`ml-3 text-[0.65rem] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${STATUS_COLORS[o.status] || "bg-gray-100 text-gray-700"}`}>{o.status}</span>
                    {o.payment_claimed && <span className="ml-2 text-[0.65rem] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-purple-100 text-purple-800">payment claimed</span>}
                  </p>
                  <p className="text-sm text-cocoa/60 mt-1">{o.customer.name} · {o.customer.phone} · {new Date(o.created_at).toLocaleString("en-IN")}</p>
                  <p className="text-sm text-cocoa/70 mt-1">{o.customer.address}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-2xl font-semibold text-saffron">{formatINR(o.amount)}</span>
                  <select
                    data-testid={`admin-order-status-${o.order_number}`}
                    value={o.status}
                    onChange={(e) => setStatus(o.id, e.target.value)}
                    className="bg-cream border border-cocoa/15 rounded-full px-4 py-2 text-sm font-semibold focus:outline-none focus:border-saffron"
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-cocoa/8 flex flex-wrap gap-x-6 gap-y-1 text-xs text-cocoa/60">
                {o.items.map((i, idx) => <span key={idx}>{i.qty} × {i.name} ({i.weight})</span>)}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "products" && (
        <div data-testid="admin-products-list" className="mt-8 space-y-3">
          {products.map((p) => (
            <div key={p.id} data-testid={`admin-product-row-${p.id}`} className="bg-card border border-cocoa/10 rounded-2xl px-5 py-4 flex flex-wrap items-center gap-4">
              <img src={p.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
              <div className="flex-1 min-w-[200px]">
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-xs text-cocoa/55">{p.category} · {p.weight}</p>
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold text-cocoa/70">
                ₹
                <input
                  type="number"
                  data-testid={`admin-product-price-${p.id}`}
                  defaultValue={p.price}
                  onBlur={(e) => { const v = Number(e.target.value); if (v && v !== p.price) saveProduct(p.id, { price: v }); }}
                  className="w-24 bg-cream border border-cocoa/15 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-saffron"
                />
              </label>
              <button
                data-testid={`admin-product-stock-toggle-${p.id}`}
                onClick={() => saveProduct(p.id, { in_stock: !p.in_stock })}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase ${p.in_stock ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-red-100 text-red-700 hover:bg-red-200"}`}
              >
                {p.in_stock ? "In Stock" : "Hidden"}
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === "settings" && (
        <div data-testid="admin-settings-panel" className="mt-8 max-w-lg bg-card border border-cocoa/10 rounded-3xl p-8">
          <h2 className="font-display text-2xl font-semibold">UPI Payment Settings</h2>
          <p className="mt-2 text-sm text-cocoa/60">Orders at checkout will show a QR code paying to this UPI ID.</p>
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="text-xs font-semibold tracking-widest uppercase text-cocoa/60">UPI ID (e.g. name@okhdfcbank)</span>
              <input
                data-testid="admin-upi-id-input"
                value={settings.upi_id}
                onChange={(e) => setSettings({ ...settings, upi_id: e.target.value })}
                className="mt-2 w-full bg-cream border border-cocoa/15 rounded-xl px-4 py-3.5 focus:outline-none focus:border-saffron"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold tracking-widest uppercase text-cocoa/60">Payee Name</span>
              <input
                data-testid="admin-payee-name-input"
                value={settings.payee_name}
                onChange={(e) => setSettings({ ...settings, payee_name: e.target.value })}
                className="mt-2 w-full bg-cream border border-cocoa/15 rounded-xl px-4 py-3.5 focus:outline-none focus:border-saffron"
              />
            </label>
            <button
              data-testid="admin-settings-save-button"
              onClick={async () => {
                const ok = await api.put("/admin/settings", settings, token);
                if (ok) toast.success("Settings saved");
              }}
              className="w-full bg-ink text-cream py-4 rounded-full font-semibold hover:bg-saffron transition-colors"
            >
              Save Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
