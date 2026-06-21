import Eyebrow from "@/components/ui/Eyebrow";

export default function ProductHero() {
  return (
    <section className="bg-white border-b border-line">
      <div className="container-max section-pad py-20 md:py-28">
        <div className="max-w-2xl">
          <Eyebrow>GlobalNest Verify</Eyebrow>
          <h1 className="font-display font-bold text-[36px] md:text-[48px] leading-[1.08] tracking-tight text-ink mt-5 text-balance">
            One workflow. Four checks. A report you can trust.
          </h1>
          <p className="text-slate-muted text-[18px] leading-relaxed mt-5 text-balance">
            GlobalNest Verify takes the documents and details behind a
            property and turns them into a clear, scored report — so you
            know what you&apos;re actually buying before you commit.
          </p>
        </div>
      </div>
    </section>
  );
}
