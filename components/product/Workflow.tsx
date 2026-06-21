"use client";

import { motion } from "framer-motion";
import { Upload, ScanSearch, FileBarChart2, ClipboardCheck, FileText } from "lucide-react";
import TrustSeal from "@/components/ui/TrustSeal";
import VerifiedBadge from "@/components/ui/VerifiedBadge";
import { palmViewScore } from "@/lib/trust-score";

const steps = [
  {
    icon: Upload,
    title: "Upload documents",
    desc: "Add title deeds, permits, contracts, and developer paperwork in any common format.",
  },
  {
    icon: ScanSearch,
    title: "AI analysis",
    desc: "Each document is read, cross-referenced, and checked for consistency and completeness.",
  },
  {
    icon: FileBarChart2,
    title: "Risk assessment",
    desc: "Inconsistencies and red flags are surfaced clearly, with context on why they matter.",
  },
  {
    icon: ClipboardCheck,
    title: "Verification summary",
    desc: "Everything comes together in a trust report you can act on, or share with your advisor.",
  },
];

function StepMock({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="flex flex-col gap-3">
        {["Title_Deed.pdf", "Developer_Permit.pdf", "Sales_Contract.pdf"].map(
          (file) => (
            <div
              key={file}
              className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3"
            >
              <FileText size={16} className="text-primary flex-shrink-0" />
              <span className="text-[14px] text-ink font-medium truncate">
                {file}
              </span>
              <span className="ml-auto text-[12px] text-slate-faint">
                Uploaded
              </span>
            </div>
          )
        )}
        <div className="rounded-xl border-2 border-dashed border-line px-4 py-5 text-center">
          <span className="text-[13px] text-slate-faint">
            Drop files or browse to add more
          </span>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="rounded-xl border border-line bg-white p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[13px] font-semibold text-slate-faint uppercase tracking-wide">
            Scanning documents
          </span>
          <span className="num text-[13px] text-primary font-semibold">
            3 of 3
          </span>
        </div>
        {["Title deed", "Developer permit", "Sales contract"].map((name) => (
          <div key={name} className="flex items-center justify-between py-2.5 border-t border-line first:border-t-0">
            <span className="text-[14px] text-ink">{name}</span>
            <VerifiedBadge status="verified" label="Matched" />
          </div>
        ))}
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="rounded-xl border border-line bg-white p-5 flex flex-col gap-2.5">
        <div className="flex items-center justify-between rounded-lg bg-secondary-tint px-4 py-3">
          <span className="text-[14px] font-medium text-ink">
            Document consistency
          </span>
          <span className="text-[13px] font-semibold text-secondary-dark">
            No issues
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-accent-tint px-4 py-3">
          <span className="text-[14px] font-medium text-ink">
            Permit renewal window
          </span>
          <span className="text-[13px] font-semibold text-accent">
            Watch
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-secondary-tint px-4 py-3">
          <span className="text-[14px] font-medium text-ink">
            Ownership chain
          </span>
          <span className="text-[13px] font-semibold text-secondary-dark">
            Clear
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-line bg-white p-5 flex items-center gap-5">
      <TrustSeal score={palmViewScore} size={88} />
      <div>
        <p className="font-display font-semibold text-[16px] text-ink">
          Verification complete
        </p>
        <p className="text-[14px] text-slate-muted mt-1 leading-relaxed">
          Report ready to view or share.
        </p>
      </div>
    </div>
  );
}

export default function Workflow() {
  return (
    <section className="bg-section">
      <div className="container-max section-pad py-24 md:py-28">
        <div className="flex flex-col gap-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className={`grid md:grid-cols-2 gap-10 items-center ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div>
                <span className="num text-[14px] font-semibold text-primary">
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-3 mt-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-ink flex-shrink-0">
                    <step.icon size={18} className="text-white" />
                  </span>
                  <h3 className="font-display font-bold text-[24px] text-ink">
                    {step.title}
                  </h3>
                </div>
                <p className="text-slate-muted text-[16px] leading-relaxed mt-4 max-w-md">
                  {step.desc}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-line shadow-elevated p-6">
                <StepMock index={i} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
