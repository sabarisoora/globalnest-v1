import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import WaitlistForm from "@/components/waitlist/WaitlistForm";
import { ShieldCheck, Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Join the waitlist — GlobalNest",
  description:
    "Get early access to GlobalNest Verify. Join as a buyer, investor, developer, or broker.",
};

const points = [
  {
    icon: ShieldCheck,
    text: "Early access to GlobalNest Verify as new markets come online",
  },
  {
    icon: Users,
    text: "A direct line to the team building the product",
  },
  {
    icon: Clock,
    text: "First look at new features before public release",
  },
];

export default function WaitlistPage() {
  return (
    <section className="bg-white">
      <div className="container-max section-pad py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>Early access</Eyebrow>
            <h1 className="font-display font-bold text-[34px] md:text-[44px] leading-[1.1] tracking-tight text-ink mt-5 text-balance">
              Be among the first to verify with confidence.
            </h1>
            <p className="text-slate-muted text-[17px] leading-relaxed mt-5 max-w-md">
              GlobalNest Verify is opening up gradually. Tell us a bit about
              yourself and we&apos;ll be in touch as access expands.
            </p>

            <div className="flex flex-col gap-4 mt-10">
              {points.map((p) => (
                <div key={p.text} className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-section flex-shrink-0">
                    <p.icon size={16} className="text-primary" />
                  </span>
                  <p className="text-[15px] text-slate-muted leading-relaxed pt-1.5">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
