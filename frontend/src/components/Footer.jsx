import React from "react";
import { Link } from "react-router-dom";
import { Phone, MapPin, Instagram, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { useStore } from "../context/StoreContext";

const Footer = () => {
  const { settings } = useStore();
  const phones = settings.contact_phones || ["+91 9086000046", "+91 9541970797", "+91 9891514797", "+91 6005650016"];

  return (
    <footer data-testid="footer" className="bg-walnut text-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20 grid md:grid-cols-3 gap-12">
        <div>
          <Logo dark />
          <p className="mt-6 text-cream/60 text-sm leading-relaxed max-w-xs">
            Single-origin Kashmiri saffron, dry fruits, wild honey and Himalayan superfoods — sourced from the orchards and fields of the valley, packed the week they arrive.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-cream/25 flex items-center justify-center hover:bg-cream hover:text-walnut transition-colors">
              <Instagram size={16} />
            </a>
          </div>
        </div>

        <div data-testid="footer-contact">
          <h4 className="text-[0.68rem] font-semibold tracking-[0.35em] uppercase text-amber-glow">Talk to us</h4>
          <ul className="mt-5 space-y-3">
            {phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`} className="inline-flex items-center gap-2.5 text-cream/85 hover:text-amber-glow transition-colors">
                  <Phone size={14} className="text-saffron-bright" /> {p}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-testid="footer-address">
          <h4 className="text-[0.68rem] font-semibold tracking-[0.35em] uppercase text-amber-glow">Visit the store</h4>
          <p className="mt-5 flex items-start gap-2.5 text-cream/85 text-sm leading-relaxed">
            <MapPin size={14} className="mt-1 shrink-0 text-saffron-bright" />
            {settings.address || "Lane no 6, Sonarkul, Karanagar - Srinagar 190010"}
          </p>
          <Link to="/shop" data-testid="footer-shop-link" className="mt-6 inline-flex items-center gap-2 font-semibold text-amber-glow hover:text-cream transition-colors">
            Shop the harvest <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.7rem] tracking-wider text-cream/45">
          <span>© {new Date().getFullYear()} Kashmir Naturals, Srinagar</span>
          <span className="font-display italic text-sm text-cream/60">From the valley, with love</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
