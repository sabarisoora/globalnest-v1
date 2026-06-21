"use client";

type TrustSealProps = {
  score: number;
  size?: number;
  label?: string;
  animate?: boolean;
};

export default function TrustSeal({
  score,
  size = 140,
  label = "Trust Score",
  animate = true,
}: TrustSealProps) {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const center = size / 2;

  const tone =
    score >= 85 ? "#10B981" : score >= 60 ? "#F59E0B" : "#EF4444";

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={8}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={tone}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animate ? offset : circumference}
          transform={`rotate(-90 ${center} ${center})`}
          style={{
            transition: animate ? "stroke-dashoffset 1.4s cubic-bezier(0.16, 1, 0.3, 1)" : "none",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="num font-semibold leading-none"
          style={{ fontSize: size * 0.26, color: "#0F172A" }}
        >
          {score}
        </span>
        <span
          className="text-slate-faint font-medium leading-none mt-1"
          style={{ fontSize: Math.max(size * 0.08, 10) }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
