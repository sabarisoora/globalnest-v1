import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: boolean;
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[15px] font-semibold transition-all duration-200 whitespace-nowrap";

  const variants = {
    primary:
      "bg-ink text-white hover:bg-primary shadow-card hover:shadow-glow hover:-translate-y-0.5",
    secondary:
      "bg-white text-ink border border-line hover:border-primary/40 hover:bg-primary-tint shadow-card",
    ghost: "text-ink hover:text-primary",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      {icon && (
        <ArrowRight
          size={16}
          strokeWidth={2.5}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}
