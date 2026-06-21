"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import { Search, ShieldCheck, Landmark, Home, Briefcase, Globe } from "lucide-react";

const future = [
  { icon: Search, label: "Property discovery" },
  { icon: ShieldCheck, label: "Verification" },
  { icon: Landmark, label: "Financing" },
  { icon: Home, label: "Ownership" },
  { icon: Briefcase, label: "Portfolio management" },
  { icon: Globe, label: "Global property intelligence" },
];

export default function Vision() {
  return (
    <section className="bg-ink relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06] bg-grid-pattern [background-size:48px_48px]"
        aria-hidden
      />
      <div className="container-max section-pad py-24 md:py-32 relative">
        <div className="max-w-2xl">
          <Eyebrow tone="accent">The roadmap</Eyebrow>
          <h2 className="font-display font-bold text-[32px] md:text-[42px] leading-[1.1] tracking-tight text-white mt-5 text-balance">
            From verification to ownership
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <p className="text-[13px] font-semibold text-white/40 uppercase tracking-wide">
              Today
            </p>
            <p className="font-display font-bold text-[24px] text-white mt-3">
              GlobalNest Verify
            </p>
            <p className="text-white/60 text-[15px] leading-relaxed mt-3">
              A trust layer that helps you evaluate properties, documents,
              developers, and brokers before you commit to a purchase.
            </p>
          </div>

          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8">
            <p className="text-[13px] font-semibold text-white/70 uppercase tracking-wide">
              Future
            </p>
            <p className="font-display font-bold text-[24px] text-white mt-3">
              The full ownership journey
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {future.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-3"
                >
                  <item.icon size={16} className="text-white/90 flex-shrink-0" />
                  <span className="text-[13.5px] font-medium text-white leading-tight">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
