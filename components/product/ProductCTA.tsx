import Button from "@/components/ui/Button";

export default function ProductCTA() {
  return (
    <section className="bg-white">
      <div className="container-max section-pad py-24 text-center">
        <h2 className="font-display font-bold text-[28px] md:text-[36px] tracking-tight text-ink text-balance max-w-xl mx-auto">
          See a real trust report, not just a description of one.
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-9">
          <Button href="/demo" variant="primary" icon>
            View the demo property
          </Button>
          <Button href="/waitlist" variant="secondary">
            Join the waitlist
          </Button>
        </div>
      </div>
    </section>
  );
}
