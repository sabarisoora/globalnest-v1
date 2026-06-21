import { Check, AlertTriangle, X } from "lucide-react";

type Status = "verified" | "pending" | "flagged";

const config = {
  verified: {
    icon: Check,
    text: "Verified",
    classes: "bg-secondary-tint text-secondary-dark",
    iconBg: "bg-secondary",
  },
  pending: {
    icon: AlertTriangle,
    text: "Pending review",
    classes: "bg-accent-tint text-accent",
    iconBg: "bg-accent",
  },
  flagged: {
    icon: X,
    text: "Flagged",
    classes: "bg-red-50 text-red-600",
    iconBg: "bg-red-500",
  },
};

export default function VerifiedBadge({
  status = "verified",
  label,
}: {
  status?: Status;
  label?: string;
}) {
  const c = config[status];
  const Icon = c.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full pl-1 pr-3 py-1 text-[13px] font-semibold ${c.classes}`}
    >
      <span className={`flex items-center justify-center w-4 h-4 rounded-full ${c.iconBg}`}>
        <Icon size={10} strokeWidth={3} className="text-white" />
      </span>
      {label ?? c.text}
    </span>
  );
}
