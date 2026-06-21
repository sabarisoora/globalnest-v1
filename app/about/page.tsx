import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import { Target, Globe2, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About — GlobalNest",
  description:
    "Why GlobalNest exists, and what we're building toward: trust infrastructure for global property ownership.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-white border-b border-line">
        <div className="container-max section-pad py-20 md:py-28">
          <div className="max-w-2xl">
            <Eyebrow>About GlobalNest</Eyebrow>
            <h1 className="font-display font-bold text-[36px] md:text-[48px] leading-[1.08] tracking-tight text-ink mt-5 text-balance">
              Property ownership shouldn&apos;t require blind trust.
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-max section-pad py-20 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-tint">
                  <Target size={18} className="text-primary" />
                </span>
                <h2 className="font-display font-bold text-[22px] text-ink">
                  Our mission
                </h2>
              </div>
              <p className="text-slate-muted text-[17px] leading-relaxed">
                Help anyone confidently discover, verify, buy, and own
                property anywhere in the world. Buying property, especially
                across borders, is one of the biggest decisions a person
                will make, and it&apos;s too often made with incomplete
                information.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary-tint">
                  <Globe2 size={18} className="text-secondary-dark" />
                </span>
                <h2 className="font-display font-bold text-[22px] text-ink">
                  Why we exist
                </h2>
              </div>
              <p className="text-slate-muted text-[17px] leading-relaxed">
                The property industry has spent decades building better
                ways to find listings. Almost nobody has built a better way
                to trust them. GlobalNest exists to close that gap, starting
                with verification and building toward the full ownership
                journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-section">
        <div className="container-max section-pad py-20 md:py-24">
          <div className="bg-white rounded-3xl border border-line shadow-card p-8 md:p-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-tint">
                <Sparkles size={18} className="text-accent" />
              </span>
              <h2 className="font-display font-bold text-[22px] text-ink">
                Founder story
              </h2>
            </div>
            <p className="text-slate-muted text-[17px] leading-relaxed max-w-2xl">
              GlobalNest started from a simple observation: people will
              spend weeks comparing listings, but have almost no reliable
              way to verify the things that actually determine whether a
              purchase is safe — the documents, the developer, the broker,
              the ownership chain. That imbalance is especially sharp for
              cross-border buyers, who often can&apos;t easily check any of it
              themselves. GlobalNest Verify is the first step toward fixing
              that: a trust layer that anyone, anywhere, can use before they
              commit to one of the biggest decisions of their life.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-max section-pad py-20 text-center">
          <h2 className="font-display font-bold text-[26px] md:text-[32px] tracking-tight text-ink text-balance max-w-xl mx-auto">
            We&apos;re building this in early access. Come see where it&apos;s headed.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Button href="/waitlist" variant="primary" icon>
              Join the waitlist
            </Button>
            <Button href="/contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
