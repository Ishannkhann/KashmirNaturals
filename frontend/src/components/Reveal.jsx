import React from "react";
import { motion } from "framer-motion";

export const FadeUp = ({ children, delay = 0, className = "", y = 36 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const Eyebrow = ({ children, dark = false }) => (
  <span className={`inline-flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.35em] uppercase ${dark ? "text-amber-glow" : "text-saffron"}`}>
    <span className={`h-px w-8 ${dark ? "bg-amber-glow/60" : "bg-saffron/50"}`} />
    {children}
  </span>
);
