"use client";

import { motion } from "framer-motion";
import { FileCheck2, Building2, ShieldCheck, ExternalLink } from "lucide-react";
import VerifiedBadge from "@/components/ui/VerifiedBadge";

const documents = [
  { name: "Title deed", status: "verified" as const, note: "Matches registry record" },
  { name: "No-objection certificate", status: "verified" as const, note: "Issued by developer" },
  { name: "Sales and purchase agreement", status: "verified" as const, note: "Terms consistent" },
  { name: "Service charge statement", status: "verified" as const, note: "Up to date" },
  { name: "Building completion certificate", status: "verified" as const, note: "Confirmed with authority" },
  { name: "Floor plan registration", status: "pending" as const, note: "Awaiting latest revision" },
];

export default function VerificationBreakdown() {
  return (
    <section className="bg-section">
      <div className="container-max section-pad py-20 md:py-24">
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl border border-line shadow-card p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-tint">
                <ShieldCheck size={18} className="text-primary" />
              </span>
              <h3 className="font-display font-semibold text-[19px] text-ink">
                Ownership status
              </h3>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Current owner</span>
                <span className="text-[14px] font-medium text-ink">
                  Developer-held (off-plan resale)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Title registration</span>
                <VerifiedBadge status="verified" label="Confirmed" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Outstanding mortgages</span>
                <span className="text-[14px] font-medium text-ink">None found</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Encumbrances</span>
                <span className="text-[14px] font-medium text-ink">None found</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="bg-white rounded-2xl border border-line shadow-card p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary-tint">
                <Building2 size={18} className="text-secondary-dark" />
              </span>
              <h3 className="font-display font-semibold text-[19px] text-ink">
                Developer verification
              </h3>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Developer</span>
                <span className="text-[14px] font-medium text-ink">
                  Marina Coast Developments
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Years active</span>
                <span className="num text-[14px] font-medium text-ink">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Completed projects</span>
                <span className="num text-[14px] font-medium text-ink">8 of 8 delivered</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-slate-muted">Regulatory standing</span>
                <VerifiedBadge status="verified" label="Licensed" />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="bg-white rounded-2xl border border-line shadow-card p-7 mt-6"
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-tint">
              <FileCheck2 size={18} className="text-accent" />
            </span>
            <h3 className="font-display font-semibold text-[19px] text-ink">
              Document verification
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mt-5">
            {documents.map((doc) => (
              <div
                key={doc.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3.5"
              >
                <div>
                  <p className="text-[14px] font-medium text-ink">{doc.name}</p>
                  <p className="text-[13px] text-slate-faint mt-0.5">{doc.note}</p>
                </div>
                <VerifiedBadge status={doc.status} />
              </div>
            ))}
          </div>

          <button className="flex items-center gap-1.5 text-[14px] font-semibold text-primary mt-5">
            View full document trail
            <ExternalLink size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
