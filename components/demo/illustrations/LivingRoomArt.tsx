export default function LivingRoomArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#EFF6FF" />
      {/* back wall + floor split */}
      <rect x="0" y="0" width="400" height="190" fill="#DBEAFE" />
      <rect x="0" y="190" width="400" height="110" fill="#F8FAFC" />
      {/* window */}
      <rect x="240" y="30" width="130" height="140" rx="4" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2" />
      <line x1="305" y1="30" x2="305" y2="170" stroke="#2563EB" strokeWidth="1.5" />
      <line x1="240" y1="100" x2="370" y2="100" stroke="#2563EB" strokeWidth="1.5" />
      {/* skyline through window */}
      <rect x="250" y="80" width="14" height="90" fill="#93C5FD" />
      <rect x="270" y="60" width="16" height="110" fill="#93C5FD" />
      <rect x="292" y="95" width="12" height="75" fill="#93C5FD" />
      <rect x="316" y="70" width="14" height="100" fill="#93C5FD" />
      <rect x="338" y="90" width="18" height="80" fill="#93C5FD" />
      {/* sofa */}
      <rect x="30" y="160" width="160" height="60" rx="10" fill="#0F172A" />
      <rect x="30" y="145" width="160" height="30" rx="10" fill="#1E293B" />
      <rect x="36" y="150" width="44" height="22" rx="6" fill="#334155" />
      <rect x="88" y="150" width="44" height="22" rx="6" fill="#334155" />
      <rect x="140" y="150" width="44" height="22" rx="6" fill="#334155" />
      {/* coffee table */}
      <rect x="60" y="225" width="90" height="8" rx="3" fill="#94A3B8" />
      <rect x="70" y="233" width="6" height="20" fill="#94A3B8" />
      <rect x="134" y="233" width="6" height="20" fill="#94A3B8" />
      {/* rug */}
      <ellipse cx="105" cy="250" rx="95" ry="14" fill="#E2E8F0" />
      {/* plant */}
      <rect x="200" y="200" width="20" height="50" rx="3" fill="#D97706" opacity="0.3" />
      <circle cx="210" cy="190" r="22" fill="#10B981" opacity="0.5" />
      <circle cx="196" cy="200" r="16" fill="#10B981" opacity="0.4" />
      <circle cx="224" cy="200" r="16" fill="#10B981" opacity="0.4" />
    </svg>
  );
}
