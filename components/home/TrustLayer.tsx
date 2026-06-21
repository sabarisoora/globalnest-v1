"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import {
  Home,
  FileCheck,
  Building2,
  UserCheck,
  FileBarChart,
  Radar,
} from "lucide-react";

const layers = [
  {
    icon: Home,
    title: "Verified Properties",
    desc: "Listing details cross-checked against public and registry records before they reach you.",
  },
  {
    icon: FileCheck,
    title: "Verified Documents",
    desc: "Title deeds, permits, and contracts authenticated for completeness and consistency.",
  },
  {
    icon: Building2,
    title: "Verified Developers",
    desc: "Track record, delivery history, and standing checked against past projects.",
  },
  {
    icon: UserCheck,
    title: "Verified Brokers",
    desc: "Licensing and reputation confirmed before they're allowed to represent a listing.",
  },
  {
    icon: FileBarChart,
    title: "Trust Reports",
    desc: "A single, readable report that brings every verification together in one place.",
  },
  {
    icon: Radar,
    title: "Risk Detection",
    desc: "Flags inconsistencies and red flags early, before they become expensive problems.",
  },
];

export default function TrustLayer() {
  return (
    <section className="bg-section">
      <div className="container-max section-pad py-24 md:py-32">
        <div className="max-w-2xl">
          <Eyebrow tone="secondary">The trust layer</Eyebrow>
          <h2 className="font-display font-bold text-[32px] md:text-[42px] leading-[1.1] tracking-tight text-ink mt-5 text-balance">
            Six checks. One report. Total clarity.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group bg-white rounded-2xl border border-line p-7 shadow-card hover:shadow-elevated hover:border-secondary/30 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-secondary-tint group-hover:bg-secondary transition-colors duration-300">
                <layer.icon
                  size={20}
                  className="text-secondary-dark group-hover:text-white transition-colors duration-300"
                  strokeWidth={2}
                />
              </div>
              <h3 className="font-display font-semibold text-[18px] text-ink mt-5">
                {layer.title}
              </h3>
              <p className="text-slate-muted text-[15px] leading-relaxed mt-2">
                {layer.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
