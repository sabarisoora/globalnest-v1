import Button from "@/components/ui/Button";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-white min-h-[60vh] flex items-center">
      <div className="container-max section-pad py-24 text-center w-full">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-section mx-auto">
          <SearchX size={26} className="text-slate-faint" />
        </div>
        <h1 className="font-display font-bold text-[32px] md:text-[40px] tracking-tight text-ink mt-6">
          This page isn&apos;t verified.
        </h1>
        <p className="text-slate-muted text-[16px] mt-3 max-w-sm mx-auto">
          We couldn&apos;t find what you were looking for. It may have moved,
          or the link might be incorrect.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Button href="/" variant="primary">
            Back to home
          </Button>
          <Button href="/demo" variant="secondary">
            See the demo
          </Button>
        </div>
      </div>
    </section>
  );
}
