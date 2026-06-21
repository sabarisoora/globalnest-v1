"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import { ShieldAlert, FileQuestion, Building2, Globe2, EyeOff } from "lucide-react";

const problems = [
  {
    icon: ShieldAlert,
    title: "Fraud",
    desc: "Fake listings and falsified ownership records cost buyers their savings, often with no recourse once funds have moved.",
  },
  {
    icon: FileQuestion,
    title: "Unverified documents",
    desc: "Title deeds, permits, and contracts are hard to authenticate from abroad, especially across unfamiliar legal systems.",
  },
  {
    icon: Building2,
    title: "Unknown developers",
    desc: "Buyers rarely have a reliable way to check a developer's track record, delivery history, or financial standing.",
  },
  {
    icon: Globe2,
    title: "Overseas buying challenges",
    desc: "Different jurisdictions, languages, and processes make cross-border purchases feel risky by default.",
  },
  {
    icon: EyeOff,
    title: "Lack of transparency",
    desc: "Critical information about a property's history and status is scattered, incomplete, or simply unavailable.",
  },
];

export default function Problem() {
  return (
    <section className="bg-section">
      <div className="container-max section-pad py-24 md:py-32">
        <div className="max-w-2xl">
          <Eyebrow tone="ink">The problem</Eyebrow>
          <h2 className="font-display font-bold text-[32px] md:text-[42px] leading-[1.1] tracking-tight text-ink mt-5 text-balance">
            Property is easy to find.
            <br />
            Trust is hard to find.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`bg-white rounded-2xl border border-line p-7 shadow-card ${
                i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-red-50">
                <p.icon size={20} className="text-red-500" strokeWidth={2} />
              </div>
              <h3 className="font-display font-semibold text-[18px] text-ink mt-5">
                {p.title}
              </h3>
              <p className="text-slate-muted text-[15px] leading-relaxed mt-2">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
