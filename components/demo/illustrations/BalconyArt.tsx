export default function BalconyArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      {/* sky */}
      <rect width="400" height="180" fill="#DBEAFE" />
      {/* water */}
      <rect x="0" y="180" width="400" height="50" fill="#93C5FD" />
      <line x1="0" y1="195" x2="400" y2="195" stroke="#60A5FA" strokeWidth="2" opacity="0.6" />
      <line x1="0" y1="210" x2="400" y2="210" stroke="#60A5FA" strokeWidth="2" opacity="0.5" />
      {/* marina towers */}
      <rect x="40" y="60" width="26" height="120" fill="#1E40AF" opacity="0.85" />
      <rect x="80" y="90" width="22" height="90" fill="#1D4ED8" opacity="0.8" />
      <rect x="115" y="40" width="30" height="140" fill="#1E40AF" opacity="0.9" />
      <rect x="160" y="75" width="24" height="105" fill="#1D4ED8" opacity="0.8" />
      <rect x="200" y="100" width="20" height="80" fill="#2563EB" opacity="0.75" />
      <rect x="235" y="55" width="28" height="125" fill="#1E40AF" opacity="0.85" />
      <rect x="278" y="85" width="22" height="95" fill="#1D4ED8" opacity="0.8" />
      <rect x="315" y="70" width="26" height="110" fill="#1E40AF" opacity="0.85" />
      {/* yachts */}
      <path d="M40 222 L60 222 L56 230 L44 230 Z" fill="#FFFFFF" />
      <line x1="50" y1="222" x2="50" y2="208" stroke="#0F172A" strokeWidth="1.5" />
      <path d="M150 226 L172 226 L168 234 L154 234 Z" fill="#FFFFFF" />
      <line x1="161" y1="226" x2="161" y2="210" stroke="#0F172A" strokeWidth="1.5" />
      {/* balcony floor + railing in foreground */}
      <rect x="0" y="230" width="400" height="70" fill="#F1F5F9" />
      <rect x="0" y="225" width="400" height="10" fill="#E2E8F0" />
      <g stroke="#94A3B8" strokeWidth="2">
        <line x1="0" y1="225" x2="400" y2="225" />
        {Array.from({ length: 17 }).map((_, i) => (
          <line key={i} x1={i * 26} y1="200" x2={i * 26} y2="225" />
        ))}
        <line x1="0" y1="200" x2="400" y2="200" />
      </g>
      {/* lounge chair */}
      <rect x="270" y="245" width="90" height="14" rx="6" fill="#0F172A" />
      <rect x="270" y="232" width="20" height="28" rx="6" fill="#1E293B" />
    </svg>
  );
}
