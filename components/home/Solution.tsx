"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import { Search, ShieldCheck, Handshake, LineChart } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover",
    desc: "Browse properties with verified data attached from the start, not bolted on after the fact.",
  },
  {
    icon: ShieldCheck,
    title: "Verify",
    desc: "Every document, developer, and broker is checked and scored before you ever make an offer.",
  },
  {
    icon: Handshake,
    title: "Purchase",
    desc: "Move forward with a clear trust report in hand, so the biggest decisions aren't made blind.",
  },
  {
    icon: LineChart,
    title: "Manage",
    desc: "Keep visibility into your property and its standing long after the purchase is complete.",
  },
];

export default function Solution() {
  return (
    <section className="bg-white">
      <div className="container-max section-pad py-24 md:py-32">
        <div className="max-w-2xl">
          <Eyebrow>The solution</Eyebrow>
          <h2 className="font-display font-bold text-[32px] md:text-[42px] leading-[1.1] tracking-tight text-ink mt-5 text-balance">
            The trust layer for global property ownership
          </h2>
          <p className="text-slate-muted text-[17px] leading-relaxed mt-5">
            GlobalNest builds confidence into every step before a purchase
            happens, so buyers can act on facts instead of faith.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mt-16 relative">
          <div
            className="hidden md:block absolute top-7 left-0 right-0 h-px bg-line"
            aria-hidden
          />
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col"
            >
              <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-2xl bg-ink shadow-elevated">
                <step.icon size={22} className="text-white" strokeWidth={2} />
              </div>

              <span className="num text-[13px] font-semibold text-primary mt-5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-semibold text-[19px] text-ink mt-1.5">
                {step.title}
              </h3>
              <p className="text-slate-muted text-[15px] leading-relaxed mt-2">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
