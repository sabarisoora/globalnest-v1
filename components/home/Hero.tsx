"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import TrustSeal from "@/components/ui/TrustSeal";
import VerifiedBadge from "@/components/ui/VerifiedBadge";
import { ShieldCheck, FileCheck2, MapPin } from "lucide-react";
import { palmViewScore } from "@/lib/trust-score";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="absolute inset-0 bg-grid-pattern opacity-[0.4] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_20%,transparent_75%)]"
        aria-hidden
      />

      <div className="container-max section-pad relative pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Eyebrow>GlobalNest Verify · Now in early access</Eyebrow>

            <h1 className="font-display font-bold text-[40px] sm:text-[52px] lg:text-[58px] leading-[1.05] tracking-tight text-ink mt-6 text-balance">
              Build Your Nest{" "}
              <span className="relative inline-block">
                Anywhere.
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 7C40 2 160 2 198 7"
                    stroke="#2563EB"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-[18px] md:text-[20px] text-slate-muted mt-6 leading-relaxed max-w-lg text-balance">
              The trusted way to discover, verify, buy, and own property
              across borders.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-10">
              <Button href="/product" variant="primary" icon className="group">
                View product
              </Button>
              <Button href="/demo" variant="secondary">
                See demo
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-10 pt-8 border-t border-line">
              <div className="flex items-center gap-2 text-slate-muted text-[14px] font-medium">
                <ShieldCheck size={16} className="text-secondary" />
                Document verification
              </div>
              <div className="flex items-center gap-2 text-slate-muted text-[14px] font-medium">
                <FileCheck2 size={16} className="text-secondary" />
                Developer checks
              </div>
              <div className="flex items-center gap-2 text-slate-muted text-[14px] font-medium">
                <MapPin size={16} className="text-secondary" />
                Cross-border ready
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl bg-white border border-line shadow-elevated p-6 md:p-8 max-w-md mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[13px] text-slate-faint font-medium">
                    Trust Report
                  </p>
                  <p className="font-display font-semibold text-[17px] text-ink mt-0.5">
                    Palm View Residence
                  </p>
                </div>
                <VerifiedBadge status="verified" />
              </div>

              <div className="flex items-center gap-6 py-6 border-y border-line">
                <TrustSeal score={palmViewScore} size={104} />
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="text-[13px] text-slate-faint">Developer</p>
                    <p className="text-[14px] font-semibold text-ink">
                      Verified — 12 years
                    </p>
                  </div>
                  <div>
                    <p className="text-[13px] text-slate-faint">Documents</p>
                    <p className="text-[14px] font-semibold text-ink">
                      6 of 6 confirmed
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-5">
                <span className="text-[13px] text-slate-faint">
                  Dubai Marina, UAE
                </span>
                <span className="num text-[15px] font-semibold text-ink">
                  AED 1.2M
                </span>
              </div>
            </div>

            <motion.div
              className="absolute -top-6 -right-4 hidden sm:flex items-center gap-2 bg-white rounded-2xl border border-line shadow-card px-4 py-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-secondary-tint">
                <ShieldCheck size={14} className="text-secondary-dark" />
              </span>
              <span className="text-[13px] font-semibold text-ink">
                Risk: Low
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
