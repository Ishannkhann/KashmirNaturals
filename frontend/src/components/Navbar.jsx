import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { useCart } from "../context/CartContext";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/shop?cat=Saffron", label: "Saffron" },
  { to: "/shop?cat=Honey", label: "Honey" },
  { to: "/shop?cat=Dry Fruits", label: "Dry Fruits" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(43,26,12,0.1)] py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
        <Link to="/" data-testid="nav-logo" aria-label="Kashmir Naturals home">
          <Logo dark={!scrolled && !menuOpen} />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className={`text-[0.78rem] font-semibold tracking-[0.18em] uppercase transition-colors ${
                scrolled ? "text-cocoa hover:text-saffron" : "text-cream/90 hover:text-amber-glow"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+919086000046"
            data-testid="nav-call-button"
            className={`hidden sm:inline-flex items-center gap-2 text-xs font-semibold tracking-wider px-4 py-2.5 rounded-full border transition-colors ${
              scrolled ? "border-cocoa/25 text-cocoa hover:bg-cocoa hover:text-cream" : "border-cream/40 text-cream hover:bg-cream hover:text-ink"
            }`}
          >
            <Phone size={13} /> Call to Order
          </a>
          <button
            data-testid="nav-cart-button"
            onClick={() => setOpen(true)}
            aria-label="Open cart"
            className={`relative w-11 h-11 rounded-full flex items-center justify-center border transition-colors ${
              scrolled ? "border-cocoa/25 text-ink hover:bg-ink hover:text-cream" : "border-cream/40 text-cream hover:bg-cream hover:text-ink"
            }`}
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span data-testid="nav-cart-count" className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-saffron text-cream text-[0.65rem] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <button
            data-testid="nav-mobile-menu-button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            className={`md:hidden w-11 h-11 rounded-full flex items-center justify-center border ${
              scrolled || menuOpen ? "border-cocoa/25 text-ink" : "border-cream/40 text-cream"
            }`}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div data-testid="nav-mobile-menu" className="md:hidden mt-3 mx-4 bg-cream rounded-2xl shadow-xl border border-cocoa/10 p-5 flex flex-col gap-4">
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} className="font-display text-2xl font-semibold text-ink hover:text-saffron">
              {l.label}
            </Link>
          ))}
          <a href="tel:+919086000046" className="text-sm font-semibold text-saffron tracking-wider">Call +91 90860 00046</a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
