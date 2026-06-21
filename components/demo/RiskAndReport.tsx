"use client";

import { motion } from "framer-motion";
import { Radar, CheckCircle2, AlertTriangle } from "lucide-react";
import TrustSeal from "@/components/ui/TrustSeal";
import Button from "@/components/ui/Button";
import { palmViewScore } from "@/lib/trust-score";

const risks = [
  {
    level: "low" as const,
    title: "Payment plan deviation",
    desc: "Construction-linked installments are slightly ahead of the original schedule. Not unusual, but worth confirming with the developer.",
  },
  {
    level: "watch" as const,
    title: "Floor plan revision pending",
    desc: "The latest floor plan registration hasn't been filed with the land authority yet. Typically resolved before handover.",
  },
  {
    level: "low" as const,
    title: "Service charge increase",
    desc: "Annual service charges rose 4% this year, in line with comparable buildings in Dubai Marina.",
  },
];

const strengths = [
  "Title deed matches land registry records exactly",
  "Developer has delivered all 8 prior projects on schedule",
  "No outstanding mortgages or legal encumbrances found",
  "Pricing sits within 3% of comparable marina-front units",
];

export default function RiskAndReport() {
  return (
    <section className="bg-white">
      <div className="container-max section-pad py-20 md:py-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-ink">
            <Radar size={18} className="text-white" />
          </span>
          <h2 className="font-display font-bold text-[24px] text-ink">
            Risk analysis
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {risks.map((risk, i) => (
            <motion.div
              key={risk.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-line p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full ${
                    risk.level === "low"
                      ? "bg-secondary-tint text-secondary-dark"
                      : "bg-accent-tint text-accent"
                  }`}
                >
                  <AlertTriangle size={11} />
                  {risk.level === "low" ? "Low risk" : "Watch"}
                </span>
              </div>
              <h3 className="font-display font-semibold text-[16px] text-ink mt-4">
                {risk.title}
              </h3>
              <p className="text-slate-muted text-[14px] leading-relaxed mt-2">
                {risk.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-3xl bg-ink p-8 md:p-10 grid md:grid-cols-[auto_1fr] gap-8 items-center"
        >
          <div className="flex flex-col items-center">
            <TrustSeal score={palmViewScore} size={140} />
            <p className="text-white/50 text-[13px] mt-4 text-center">
              Full trust report
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-[22px] text-white">
              Palm View Residence is verified with a {palmViewScore} trust score
            </h3>
            <p className="text-white/60 text-[15px] leading-relaxed mt-3 max-w-xl">
              Strong documentation, a reliable developer, and no legal
              red flags. The two items marked &ldquo;watch&rdquo; are common at this
              stage and worth confirming before signing.
            </p>
            <ul className="flex flex-col gap-2 mt-5">
              {strengths.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-white/80 text-[14px]">
                  <CheckCircle2 size={16} className="text-secondary mt-0.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button href="/waitlist" variant="primary" icon className="!bg-white !text-ink hover:!bg-secondary hover:!text-white">
                Get reports like this
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
