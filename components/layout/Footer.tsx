import Link from "next/link";
import Logo from "@/components/ui/Logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "GlobalNest Verify" },
      { href: "/demo", label: "Demo property" },
      { href: "/waitlist", label: "Join the waitlist" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-max section-pad py-16">
        <div className="flex flex-col md:flex-row md:justify-between gap-12">
          <div className="max-w-sm">
            <Logo className="[&_span]:text-white [&_div]:bg-white/10" />
            <p className="text-white/55 text-[15px] mt-4 leading-relaxed">
              The trust infrastructure for global property ownership. Helping
              anyone confidently discover, verify, buy, and own property
              anywhere in the world.
            </p>
          </div>

          <div className="flex gap-12 sm:gap-20">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-white/40 text-[13px] font-semibold uppercase tracking-wide mb-4">
                  {col.title}
                </p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-white/75 hover:text-white text-[15px] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-white/40 text-[13px]">
            © 2026 GlobalNest. All rights reserved.
          </p>
          <p className="text-white/40 text-[13px]">
            Built for confidence in cross-border property ownership.
          </p>
        </div>
      </div>
    </footer>
  );
}
