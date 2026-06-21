"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import TrustSeal from "@/components/ui/TrustSeal";
import VerifiedBadge from "@/components/ui/VerifiedBadge";
import { TrendingUp, TrendingDown, Minus, ShieldCheck } from "lucide-react";
import { palmViewMetrics, palmViewScore } from "@/lib/trust-score";

const trendByLabel: Record<string, "up" | "down" | "flat"> = {
  "Title clarity": "up",
  "Developer track record": "up",
  "Market price fit": "flat",
  "Legal compliance": "up",
};

const insights = palmViewMetrics.map((m) => ({
  label: m.label,
  value: m.value,
  trend: trendByLabel[m.label] ?? "flat",
}));

const risks = [
  { label: "Payment plan deviation", level: "Low" },
  { label: "Permit renewal due", level: "Watch" },
];

export default function ProductPreview() {
  return (
    <section className="bg-white">
      <div className="container-max section-pad py-24 md:py-32">
        <div className="max-w-2xl">
          <Eyebrow>Inside the product</Eyebrow>
          <h2 className="font-display font-bold text-[32px] md:text-[42px] leading-[1.1] tracking-tight text-ink mt-5 text-balance">
            What a trust report actually looks like
          </h2>
          <p className="text-slate-muted text-[17px] leading-relaxed mt-5">
            Every property in GlobalNest carries a live report: a trust
            score, a document trail, a developer history, and the risks
            worth knowing about.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-3xl border border-line bg-section shadow-elevated overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-line bg-white">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-ink">
                <ShieldCheck size={16} className="text-white" />
              </span>
              <div>
                <p className="font-display font-semibold text-[15px] text-ink leading-none">
                  Verification Dashboard
                </p>
                <p className="text-[13px] text-slate-faint mt-1">
                  Palm View Residence — Dubai Marina
                </p>
              </div>
            </div>
            <VerifiedBadge status="verified" />
          </div>

          <div className="grid md:grid-cols-[280px_1fr] divide-y md:divide-y-0 md:divide-x divide-line">
            <div className="p-7 md:p-8 flex flex-col items-center justify-center bg-white">
              <TrustSeal score={palmViewScore} size={150} />
              <p className="text-[13px] text-slate-faint mt-5 text-center leading-relaxed">
                Based on 6 document checks, developer history, and live
                market data
              </p>
            </div>

            <div className="p-7 md:p-8 bg-white">
              <p className="text-[13px] font-semibold text-slate-faint uppercase tracking-wide mb-4">
                Property insights
              </p>
              <div className="flex flex-col gap-4">
                {insights.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <span className="text-[14px] text-ink font-medium w-44 flex-shrink-0">
                      {item.label}
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-section overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                    <span className="num text-[13px] font-semibold text-ink w-9 text-right">
                      {item.value}
                    </span>
                    {item.trend === "up" && (
                      <TrendingUp size={15} className="text-secondary" />
                    )}
                    {item.trend === "flat" && (
                      <Minus size={15} className="text-slate-faint" />
                    )}
                    {item.trend === "down" && (
                      <TrendingDown size={15} className="text-red-500" />
                    )}
                  </div>
                ))}
              </div>

              <p className="text-[13px] font-semibold text-slate-faint uppercase tracking-wide mt-7 mb-4">
                Risk factors
              </p>
              <div className="flex flex-col gap-2.5">
                {risks.map((risk) => (
                  <div
                    key={risk.label}
                    className="flex items-center justify-between rounded-xl bg-section px-4 py-3"
                  >
                    <span className="text-[14px] text-ink font-medium">
                      {risk.label}
                    </span>
                    <span
                      className={`text-[13px] font-semibold ${
                        risk.level === "Low"
                          ? "text-secondary-dark"
                          : "text-accent"
                      }`}
                    >
                      {risk.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
