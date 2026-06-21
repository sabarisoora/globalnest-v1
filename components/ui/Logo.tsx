export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex items-center justify-center w-9 h-9 rounded-[10px] bg-ink">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M10 1.5L18 5.5V14.5L10 18.5L2 14.5V5.5L10 1.5Z"
            stroke="white"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 7.2V12.8M6.5 7.2L13.5 12.8M13.5 12.8V7.2"
            stroke="white"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="font-display font-bold text-[19px] tracking-tight text-ink">
        GlobalNest
      </span>
    </div>
  );
}
