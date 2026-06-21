"use client";

import { useState } from "react";
import { MapPin, BedDouble, Bath, Maximize, Building2 } from "lucide-react";
import VerifiedBadge from "@/components/ui/VerifiedBadge";
import TrustSeal from "@/components/ui/TrustSeal";
import { palmViewScore } from "@/lib/trust-score";
import LivingRoomArt from "@/components/demo/illustrations/LivingRoomArt";
import BalconyArt from "@/components/demo/illustrations/BalconyArt";
import BedroomArt from "@/components/demo/illustrations/BedroomArt";
import KitchenArt from "@/components/demo/illustrations/KitchenArt";

const images = [
  { label: "Living room", Art: LivingRoomArt },
  { label: "Marina view balcony", Art: BalconyArt },
  { label: "Primary bedroom", Art: BedroomArt },
  { label: "Kitchen", Art: KitchenArt },
];

function GalleryFrame({
  Art,
  label,
}: {
  Art: (typeof images)[number]["Art"];
  label: string;
}) {
  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-section">
      <Art />
      <span className="absolute bottom-3 left-3 text-[12.5px] font-semibold px-3 py-1.5 rounded-full bg-white/90 text-ink shadow-card">
        {label}
      </span>
    </div>
  );
}

export default function PropertyHeader() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white border-b border-line">
      <div className="container-max section-pad py-10 md:py-14">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <VerifiedBadge status="verified" label="Verified property" />
            <h1 className="font-display font-bold text-[32px] md:text-[40px] tracking-tight text-ink mt-4">
              Palm View Residence
            </h1>
            <div className="flex items-center gap-2 text-slate-muted mt-2">
              <MapPin size={16} />
              <span className="text-[15px]">Dubai Marina, United Arab Emirates</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="text-[13px] text-slate-faint">Asking price</p>
              <p className="num font-display font-bold text-[28px] text-ink">
                AED 1.2M
              </p>
            </div>
            <TrustSeal score={palmViewScore} size={86} />
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_280px] gap-3 mt-8 h-[280px] md:h-[380px]">
          <div className="rounded-2xl overflow-hidden">
            <GalleryFrame Art={images[active].Art} label={images[active].label} />
          </div>
          <div className="hidden md:grid grid-rows-3 gap-3">
            {images.map((img, i) =>
              i === active ? null : (
                <button
                  key={img.label}
                  onClick={() => setActive(i)}
                  className="rounded-xl overflow-hidden text-left"
                >
                  <GalleryFrame Art={img.Art} label={img.label} />
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-line">
          <div className="flex items-center gap-2 text-ink">
            <BedDouble size={18} className="text-slate-faint" />
            <span className="text-[15px] font-medium">2 bedrooms</span>
          </div>
          <div className="flex items-center gap-2 text-ink">
            <Bath size={18} className="text-slate-faint" />
            <span className="text-[15px] font-medium">2.5 bathrooms</span>
          </div>
          <div className="flex items-center gap-2 text-ink">
            <Maximize size={18} className="text-slate-faint" />
            <span className="text-[15px] font-medium">1,340 sq ft</span>
          </div>
          <div className="flex items-center gap-2 text-ink">
            <Building2 size={18} className="text-slate-faint" />
            <span className="text-[15px] font-medium">Completed 2023</span>
          </div>
        </div>
      </div>
    </section>
  );
}
