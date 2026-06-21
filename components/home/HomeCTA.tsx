import Button from "@/components/ui/Button";

export default function HomeCTA() {
  return (
    <section className="bg-white">
      <div className="container-max section-pad py-24 md:py-28">
        <div className="rounded-3xl bg-section border border-line px-8 py-16 md:py-20 text-center">
          <h2 className="font-display font-bold text-[28px] md:text-[38px] leading-[1.1] tracking-tight text-ink text-balance max-w-2xl mx-auto">
            Make your next property decision with confidence, not guesswork.
          </h2>
          <p className="text-slate-muted text-[17px] mt-5 max-w-lg mx-auto">
            Join the waitlist or explore a real verification report from
            GlobalNest Verify.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-9">
            <Button href="/waitlist" variant="primary" icon>
              Join the waitlist
            </Button>
            <Button href="/demo" variant="secondary">
              See demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
