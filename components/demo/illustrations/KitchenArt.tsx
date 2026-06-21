export default function KitchenArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#ECFDF5" />
      <rect x="0" y="0" width="400" height="150" fill="#D1FAE5" />
      <rect x="0" y="150" width="400" height="150" fill="#F8FAFC" />
      {/* upper cabinets */}
      <rect x="20" y="20" width="120" height="60" rx="4" fill="#0F172A" />
      <line x1="80" y1="20" x2="80" y2="80" stroke="#1E293B" strokeWidth="2" />
      <rect x="170" y="20" width="120" height="60" rx="4" fill="#0F172A" />
      <line x1="230" y1="20" x2="230" y2="80" stroke="#1E293B" strokeWidth="2" />
      {/* backsplash + counter */}
      <rect x="0" y="95" width="400" height="55" fill="#FFFFFF" />
      <rect x="0" y="150" width="400" height="14" fill="#E2E8F0" />
      {/* lower cabinets */}
      <rect x="0" y="164" width="400" height="90" fill="#10B981" opacity="0.18" />
      <rect x="20" y="170" width="90" height="78" rx="4" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
      <rect x="120" y="170" width="90" height="78" rx="4" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
      <rect x="220" y="170" width="90" height="78" rx="4" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
      {/* sink */}
      <rect x="135" y="105" width="60" height="35" rx="6" fill="#CBD5E1" />
      <rect x="142" y="112" width="46" height="21" rx="4" fill="#94A3B8" />
      <rect x="160" y="90" width="6" height="20" fill="#475569" />
      {/* stove */}
      <rect x="240" y="105" width="80" height="45" rx="4" fill="#1E293B" />
      <circle cx="258" cy="120" r="8" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
      <circle cx="302" cy="120" r="8" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
      <circle cx="258" cy="138" r="8" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
      <circle cx="302" cy="138" r="8" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
      {/* island */}
      <rect x="40" y="225" width="180" height="14" fill="#E2E8F0" />
      <rect x="55" y="239" width="150" height="40" fill="#0F172A" opacity="0.06" />
      {/* hanging pendant lights */}
      <line x1="90" y1="0" x2="90" y2="40" stroke="#94A3B8" strokeWidth="1.5" />
      <ellipse cx="90" cy="46" rx="10" ry="7" fill="#F59E0B" opacity="0.6" />
      <line x1="170" y1="0" x2="170" y2="40" stroke="#94A3B8" strokeWidth="1.5" />
      <ellipse cx="170" cy="46" rx="10" ry="7" fill="#F59E0B" opacity="0.6" />
    </svg>
  );
}
