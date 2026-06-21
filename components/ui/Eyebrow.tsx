import { ReactNode } from "react";

export default function Eyebrow({
  children,
  tone = "primary",
}: {
  children: ReactNode;
  tone?: "primary" | "secondary" | "accent" | "ink";
}) {
  const tones = {
    primary: "text-primary bg-primary-tint",
    secondary: "text-secondary-dark bg-secondary-tint",
    accent: "text-accent bg-accent-tint",
    ink: "text-ink bg-section",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold tracking-wide uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
