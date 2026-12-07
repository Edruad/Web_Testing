// Ilustrasi SVG untuk halaman landing

export function IlustrasiKeranjang(props) {
  return (
<svg {...props} viewBox="0 0 320 280" role="img" aria-label="Ilustrasi keranjang sayuran">
        <ellipse cx="160" cy="258" rx="120" ry="14" fill="rgba(0,0,0,0.15)"/>
        <g>
          <path d="M40 150 L280 150 L260 250 Q160 270 60 250 Z" fill="#B98A4E"/>
          <path d="M40 150 L280 150 L272 180 L48 180 Z" fill="#C89A5E"/>
          <line x1="58" y1="150" x2="68" y2="252" stroke="#9C7038" strokeWidth="4"/>
          <line x1="110" y1="150" x2="115" y2="262" stroke="#9C7038" strokeWidth="4"/>
          <line x1="162" y1="150" x2="162" y2="266" stroke="#9C7038" strokeWidth="4"/>
          <line x1="214" y1="150" x2="209" y2="262" stroke="#9C7038" strokeWidth="4"/>
          <line x1="262" y1="150" x2="252" y2="252" stroke="#9C7038" strokeWidth="4"/>
        </g>
        <g>
          <ellipse cx="110" cy="128" rx="30" ry="24" fill="#6B9B5E"/>
          <ellipse cx="85" cy="118" rx="20" ry="17" fill="#6B9B5E"/>
          <ellipse cx="135" cy="118" rx="20" ry="17" fill="#6B9B5E"/>
          <ellipse cx="110" cy="105" rx="22" ry="18" fill="#7FAE70"/>
          <rect x="102" y="128" width="16" height="22" rx="4" fill="#C8BE93"/>
        </g>
        <g>
          <circle cx="180" cy="128" r="26" fill="#C2452E"/>
          <path d="M170 106 Q180 94 190 106 Q182 100 178 108 Q176 100 170 106 Z" fill="#6B9B5E"/>
        </g>
        <g>
          <path d="M230 150 L245 92 L256 150 Z" fill="#E08A33"/>
          <path d="M238 92 Q245 72 252 92" stroke="#6B9B5E" strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M243 90 Q248 70 254 90" stroke="#7FAE70" strokeWidth="5" fill="none" strokeLinecap="round"/>
        </g>
        <g>
          <ellipse cx="60" cy="118" rx="16" ry="14" fill="#E3B23C" transform="rotate(-10 60 118)"/>
          <path d="M60 104 Q64 94 70 100" stroke="#6B9B5E" strokeWidth="4" fill="none" strokeLinecap="round"/>
        </g>
      </svg>
  );
}

export function IlustrasiKebun(props) {
  return (
<svg {...props} viewBox="0 0 120 120" role="img" aria-label="Ilustrasi perkebunan sayur">
        <circle cx="60" cy="60" r="56" fill="#EEF2E8"/>
        <path d="M20 85 Q60 60 100 85 L100 100 L20 100 Z" fill="#9C7038"/>
        <g>
          <ellipse cx="42" cy="72" rx="13" ry="10" fill="#6B9B5E"/>
          <rect x="39" y="72" width="6" height="12" fill="#C8BE93"/>
        </g>
        <g>
          <circle cx="62" cy="68" r="10" fill="#C2452E"/>
          <path d="M57 58 Q62 50 67 58" stroke="#6B9B5E" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </g>
        <g>
          <path d="M82 84 L90 56 L98 84 Z" fill="#E08A33"/>
          <path d="M86 56 Q90 46 94 56" stroke="#6B9B5E" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </g>
      </svg>
  );
}
