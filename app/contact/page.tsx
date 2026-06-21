import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import ContactForm from "@/components/contact/ContactForm";
import { Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact — GlobalNest",
  description: "Get in touch with the GlobalNest team.",
};

export default function ContactPage() {
  return (
    <section className="bg-white">
      <div className="container-max section-pad py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="font-display font-bold text-[34px] md:text-[44px] leading-[1.1] tracking-tight text-ink mt-5 text-balance">
              Questions, ideas, partnerships — we&apos;d like to hear them.
            </h1>
            <p className="text-slate-muted text-[17px] leading-relaxed mt-5 max-w-md">
              Whether you&apos;re a buyer curious about verification, a
              developer interested in being listed, or an investor who wants
              to learn more, send us a note.
            </p>

            <div className="flex flex-col gap-4 mt-10">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-section">
                  <Mail size={16} className="text-primary" />
                </span>
                <span className="text-[15px] text-ink font-medium">
                  hello@globalnest.com
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-section">
                  <MapPin size={16} className="text-primary" />
                </span>
                <span className="text-[15px] text-ink font-medium">
                  Abu Dhabi, United Arab Emirates
                </span>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
