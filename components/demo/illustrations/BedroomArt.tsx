export default function BedroomArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#FEF3C7" opacity="0.25" />
      <rect x="0" y="0" width="400" height="200" fill="#FDE68A" opacity="0.35" />
      <rect x="0" y="200" width="400" height="100" fill="#FAFAF9" />
      {/* window */}
      <rect x="280" y="25" width="100" height="120" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <line x1="330" y1="25" x2="330" y2="145" stroke="#F59E0B" strokeWidth="1.5" />
      <line x1="280" y1="85" x2="380" y2="85" stroke="#F59E0B" strokeWidth="1.5" />
      {/* headboard */}
      <rect x="40" y="100" width="160" height="60" rx="14" fill="#0F172A" />
      {/* bed base */}
      <rect x="30" y="150" width="180" height="80" rx="10" fill="#E2E8F0" />
      {/* duvet */}
      <rect x="30" y="165" width="180" height="65" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* pillows */}
      <rect x="45" y="150" width="55" height="34" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="108" y="150" width="55" height="34" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* throw */}
      <rect x="30" y="205" width="180" height="25" fill="#F59E0B" opacity="0.55" />
      {/* nightstand + lamp */}
      <rect x="220" y="180" width="40" height="50" rx="4" fill="#94A3B8" />
      <rect x="232" y="150" width="6" height="32" fill="#64748B" />
      <path d="M222 150 L248 150 L242 132 L228 132 Z" fill="#F59E0B" opacity="0.7" />
      {/* rug */}
      <ellipse cx="120" cy="255" rx="110" ry="14" fill="#FDE68A" opacity="0.4" />
    </svg>
  );
}
