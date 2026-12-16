import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, Phone, MapPin, PackageCheck, Leaf, Mountain } from "lucide-react";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import Marquee from "../components/Marquee";
import { FadeUp, Eyebrow } from "../components/Reveal";

const HERO_IMG = "https://static.prod-images.emergentagent.com/jobs/14220574-1c13-4ae7-8272-0a23322db78a/images/a2a3a2f5a68c16309de0a427de1f36baca6c74676bd492b660e981bbb5282b88.jpeg";
const STORY_IMG = "https://static.prod-images.emergentagent.com/jobs/14220574-1c13-4ae7-8272-0a23322db78a/images/190a14a12fc89dd511df65ae0918eff3d01be85e02c285e562940b0326784a89.jpeg";
const FLATLAY_IMG = "https://static.prod-images.emergentagent.com/jobs/14220574-1c13-4ae7-8272-0a23322db78a/images/2dfc53ff2dc7b2563c1c210f1666e386b754f9c5dd20756ad1b5fea0624b3044.jpeg";

const CATEGORY_IMAGES = {
  Saffron: "https://images.pexels.com/photos/10487658/pexels-photo-10487658.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  Honey: "https://images.unsplash.com/photo-1771405317876-616a62efd97e?w=940&q=85&auto=format&fit=crop",
  "Dry Fruits": "https://images.unsplash.com/photo-1769255484682-c7260b13d564?w=940&q=85&auto=format&fit=crop",
  "Teas & Kehwas": "https://images.unsplash.com/photo-1709004157726-cb9df09bfce5?w=940&q=85&auto=format&fit=crop",
  "Spices & Herbs": "https://images.unsplash.com/photo-1784382265443-b90fc6b9c349?w=940&q=85&auto=format&fit=crop",
  "Pulses & Grains": "https://images.pexels.com/photos/13620783/pexels-photo-13620783.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  Pickles: "https://images.pexels.com/photos/11584813/pexels-photo-11584813.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  Shilajit: "https://images.pexels.com/photos/357743/pexels-photo-357743.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};

const MARQUEE_ITEMS = [
  "Mongra Saffron · Pampore", "Snow-White Walnut Kernels", "Wild Acacia Honey", "Gucchi Morels",
  "Kashmiri Kahwa", "Mushk Budij Rice", "Himalayan Shilajit", "Sun-Dried Chillies",
];

const HEADLINE = [
  { text: "The Valley's", italic: false },
  { text: "Harvest,", italic: false },
  { text: "Brought Home.", italic: true },
];

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} data-testid="hero" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-walnut">
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <img src={HERO_IMG} alt="Saffron harvest in Kashmir at golden hour" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-walnut via-walnut/35 to-walnut/55" />

      <motion.div style={{ opacity: contentOpacity }} className="relative z-10 h-full max-w-7xl mx-auto px-5 md:px-10 flex flex-col justify-end pb-20 md:pb-24">
        <motion.span
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}
          className="text-[0.68rem] font-semibold tracking-[0.4em] uppercase text-amber-glow"
        >
          Single-Origin · Srinagar, Kashmir
        </motion.span>

        <h1 className="mt-5 font-display text-cream font-semibold leading-[0.95] text-[clamp(3rem,9vw,7.5rem)]">
          {HEADLINE.map((line, i) => (
            <span key={i} className="reveal-line">
              <motion.span
                className={`block ${line.italic ? "italic text-amber-glow" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.35 + i * 0.16, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8 }}
          className="mt-6 max-w-xl text-cream/75 text-base md:text-lg leading-relaxed"
        >
          Mongra saffron, snow-white walnut kernels, wild honey and Himalayan superfoods —
          picked in the valley, packed the week they arrive, and sent to your table.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link to="/shop" data-testid="hero-shop-cta" className="group inline-flex items-center gap-3 bg-saffron hover:bg-saffron-bright text-cream px-8 py-4 rounded-full font-semibold tracking-wide transition-colors">
            Shop the Harvest <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <a href="#story" data-testid="hero-story-cta" className="inline-flex items-center gap-2 border border-cream/35 text-cream px-8 py-4 rounded-full font-semibold tracking-wide hover:bg-cream hover:text-ink transition-colors">
            Our Story
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2 text-cream/60"
      >
        <span className="text-[0.6rem] tracking-[0.3em] uppercase [writing-mode:vertical-lr]">Scroll</span>
        <ArrowDown size={15} className="animate-bounce" />
      </motion.div>
    </section>
  );
};

const CategoryBento = () => {
  const { categories } = useStore();
  const spans = ["md:col-span-2 md:row-span-2", "md:col-span-2", "md:col-span-1", "md:col-span-1", "md:col-span-1", "md:col-span-1", "md:col-span-2", "md:col-span-2"];
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
      <FadeUp className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <div>
          <Eyebrow>The Pantry</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-tight">Eight shelves,<br />one valley.</h2>
        </div>
        <Link to="/shop" data-testid="bento-view-all" className="group inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-saffron hover:text-ink transition-colors">
          View everything <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </FadeUp>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[190px] gap-4">
        {(categories.length ? categories : []).map((cat, i) => (
          <FadeUp key={cat.name} delay={i * 0.05} className={spans[i % spans.length]}>
            <Link
              to={`/shop?cat=${encodeURIComponent(cat.name)}`}
              data-testid={`category-card-${cat.name.toLowerCase().replace(/[^a-z]/g, "-")}`}
              className="group relative block w-full h-full min-h-[190px] overflow-hidden clip-frame-alt bg-parchment"
            >
              <img src={CATEGORY_IMAGES[cat.name]} alt={cat.name} loading="lazy" className="spotlight-img absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-walnut/85 via-walnut/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold text-cream">{cat.name}</h3>
                  <p className="text-cream/60 text-xs tracking-widest uppercase mt-1">{cat.count} {cat.count === 1 ? "item" : "items"}</p>
                </div>
                <span className="w-10 h-10 rounded-full border border-cream/40 flex items-center justify-center text-cream group-hover:bg-saffron group-hover:border-saffron transition-colors">
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};

const Featured = () => {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  return (
    <section className="bg-parchment/60 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <FadeUp>
          <Eyebrow>Most Loved</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold">Chosen again & again.</h2>
        </FadeUp>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8" data-testid="featured-products">
          {featured.map((p, i) => (
            <FadeUp key={p.id} delay={i * 0.08}>
              <ProductCard product={p} index={i} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

const Story = () => (
  <section id="story" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 scroll-mt-20">
    <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
      <FadeUp>
        <div className="relative">
          <img src={STORY_IMG} alt="Hands holding freshly picked saffron" loading="lazy" className="clip-frame w-full aspect-[4/5] object-cover" />
          <div className="absolute -bottom-6 -right-4 md:-right-8 bg-walnut text-cream px-7 py-6 clip-frame-alt max-w-[240px]">
            <p className="font-display italic text-xl leading-snug">"Koshur" — of Kashmir. Everything we sell is just that.</p>
          </div>
        </div>
      </FadeUp>
      <FadeUp delay={0.12}>
        <Eyebrow>Our Story</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-tight">Short paths.<br />Long traditions.</h2>
        <div className="mt-7 space-y-5 text-cocoa/80 leading-relaxed">
          <p>
            Kashmir Naturals began in a lane in Karanagar, Srinagar — a short drive from the saffron fields of
            Pampore and the walnut orchards of the valley. We buy directly from growers and sorters we know by name.
          </p>
          <p>
            No warehouses in between, no repackaging seasons later. Mongra saffron in autumn, snow-white walnut
            kernels at harvest, honey spun from valley wildflower meadows — each order is packed the week it arrives.
          </p>
        </div>
        <div className="mt-9 grid grid-cols-3 gap-4" data-testid="story-pillars">
          {[
            { icon: Mountain, title: "Single Origin", sub: "Grown in the valley" },
            { icon: PackageCheck, title: "Freshly Packed", sub: "The week it arrives" },
            { icon: Leaf, title: "Nothing Added", sub: "No colours, no syrups" },
          ].map((f) => (
            <div key={f.title} className="border-t border-cocoa/20 pt-4">
              <f.icon size={18} className="text-saffron" />
              <h3 className="mt-3 font-semibold text-sm">{f.title}</h3>
              <p className="text-xs text-cocoa/60 mt-1">{f.sub}</p>
            </div>
          ))}
        </div>
      </FadeUp>
    </div>
  </section>
);

const Flatlay = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="relative h-[55vh] md:h-[70vh] overflow-hidden">
      <motion.img
        src={FLATLAY_IMG}
        alt="Kashmiri pantry flat-lay"
        style={{ y }}
        className="absolute inset-0 w-full h-[124%] object-cover -top-[12%]"
      />
      <div className="absolute inset-0 bg-walnut/25" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <FadeUp>
          <p className="font-display italic text-3xl md:text-5xl text-cream text-center max-w-3xl leading-snug drop-shadow-lg">
            "A pantry is a landscape — ours is Kashmir."
          </p>
        </FadeUp>
      </div>
    </section>
  );
};

const ContactCTA = () => (
  <section data-testid="contact-section" className="bg-walnut text-cream">
    <div className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <FadeUp>
        <Eyebrow dark>Order or Visit</Eyebrow>
        <h2 className="mt-4 font-display text-4xl md:text-6xl font-semibold leading-tight">
          Call it in,<br />or come by <span className="italic text-amber-glow">the lane.</span>
        </h2>
        <p className="mt-5 text-cream/65 max-w-md leading-relaxed">
          Prefer to order on the phone? Any of our numbers below works — we deliver across Srinagar and ship nationwide.
        </p>
      </FadeUp>
      <FadeUp delay={0.12} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-testid="contact-phones">
          {["+91 9086000046", "+91 9541970797", "+91 9891514797", "+91 6005650016"].map((p) => (
            <a key={p} href={`tel:${p.replace(/\s/g, "")}`} data-testid={`contact-phone-${p.replace(/\D/g, "")}`}
              className="flex items-center gap-3 border border-cream/15 rounded-full px-5 py-3.5 hover:bg-cream hover:text-ink transition-colors text-sm font-medium">
              <Phone size={14} className="text-amber-glow" /> {p}
            </a>
          ))}
        </div>
        <p className="flex items-start gap-3 text-cream/70 text-sm pt-2">
          <MapPin size={15} className="mt-0.5 shrink-0 text-amber-glow" />
          Lane no 6, Sonarkul, Karanagar — Srinagar 190010
        </p>
      </FadeUp>
    </div>
  </section>
);

const Home = () => (
  <>
    <Hero />
    <Marquee items={MARQUEE_ITEMS} />
    <CategoryBento />
    <Featured />
    <Story />
    <Flatlay />
    <ContactCTA />
  </>
);

export default Home;
