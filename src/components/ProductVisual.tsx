import { useState } from 'react';
import type { Product } from '../types/store';

interface ProductVisualProps {
  product: Product;
  selectedHex?: string;
  className?: string;
}

function PackagingSvg({ product, selectedHex }: { product: Product; selectedHex?: string }) {
  const accent = selectedHex || product.accentTone;

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative select-none overflow-hidden"
      style={{ backgroundColor: product.wellTone }}
    >
      <div
        className="w-36 h-36 rounded-full absolute -bottom-12 opacity-20"
        style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 72%)` }}
      />
      <svg
        viewBox="0 0 220 175"
        className="w-4/5 h-4/5 drop-shadow-[0_14px_20px_rgba(29,23,26,0.12)]"
        aria-hidden="true"
      >
        <ellipse cx="110" cy="154" rx="58" ry="8" fill="#1D171A" opacity="0.10" />

        {product.packaging === 'lipstick' && (
          <g transform="translate(86, 22)">
            <path d="M12 34 L36 16 L36 62 L12 62 Z" fill={accent} />
            <path d="M12 34 L24 25 L24 62 L12 62 Z" fill="#FFFFFF" opacity="0.18" />
            <rect x="8" y="60" width="32" height="24" rx="2" fill="#C9A896" />
            <rect x="11" y="62" width="6" height="20" fill="#FFFFFF" opacity="0.35" />
            <rect x="4" y="84" width="40" height="46" rx="4" fill="#2A1D24" />
            <rect x="9" y="87" width="6" height="40" rx="2" fill="#FFFFFF" opacity="0.16" />
            <rect x="4" y="124" width="40" height="6" rx="1" fill="#C9A896" />
          </g>
        )}

        {product.packaging === 'dropper' && (
          <g transform="translate(76, 18)">
            <rect x="27" y="4" width="14" height="22" rx="7" fill="#1D171A" />
            <rect x="19" y="24" width="30" height="14" rx="3" fill="#B5986D" />
            <rect x="22" y="26" width="5" height="10" fill="#FFFFFF" opacity="0.32" />
            <rect x="12" y="42" width="44" height="90" rx="10" fill={accent} />
            <rect x="18" y="46" width="7" height="82" rx="3" fill="#FFFFFF" opacity="0.22" />
            <rect x="16" y="72" width="36" height="40" rx="2" fill="#FAF9F7" opacity="0.92" />
            <line x1="22" y1="84" x2="46" y2="84" stroke="#1D171A" strokeWidth="1.5" opacity="0.65" />
            <line x1="25" y1="92" x2="43" y2="92" stroke={accent} strokeWidth="1.2" opacity="0.7" />
            <line x1="28" y1="100" x2="40" y2="100" stroke="#62565C" strokeWidth="1" opacity="0.5" />
          </g>
        )}

        {product.packaging === 'jar' && (
          <g transform="translate(64, 52)">
            <rect x="6" y="12" width="80" height="24" rx="5" fill="#E9E3DC" stroke="#CFC7BE" strokeWidth="1" />
            <rect x="12" y="15" width="16" height="18" fill="#FFFFFF" opacity="0.45" />
            <rect x="10" y="36" width="72" height="58" rx="10" fill="#FFFFFF" stroke="#DCD5CF" strokeWidth="1" />
            <rect x="14" y="42" width="64" height="46" rx="7" fill={accent} opacity="0.16" />
            <rect x="20" y="54" width="52" height="24" rx="2" fill="#FAF9F7" />
            <line x1="28" y1="63" x2="64" y2="63" stroke="#1D171A" strokeWidth="1.5" opacity="0.65" />
            <line x1="34" y1="70" x2="58" y2="70" stroke={accent} strokeWidth="1.2" opacity="0.75" />
          </g>
        )}

        {product.packaging === 'bottle' && (
          <g transform="translate(79, 18)">
            <rect x="24" y="4" width="14" height="10" rx="2" fill="#FAF9F7" stroke="#D3CDD0" />
            <rect x="19" y="14" width="24" height="16" rx="2" fill="#BFA377" />
            <rect x="10" y="30" width="42" height="102" rx="8" fill={accent} opacity="0.88" />
            <rect x="16" y="34" width="6" height="94" rx="3" fill="#FFFFFF" opacity="0.28" />
            <rect x="14" y="64" width="34" height="42" rx="2" fill="#FAF9F7" opacity="0.94" />
            <line x1="20" y1="76" x2="42" y2="76" stroke="#1D171A" strokeWidth="1.5" opacity="0.65" />
            <line x1="23" y1="84" x2="39" y2="84" stroke={accent} strokeWidth="1.2" opacity="0.75" />
            <line x1="25" y1="92" x2="37" y2="92" stroke="#62565C" strokeWidth="1" opacity="0.5" />
          </g>
        )}

        {product.packaging === 'compact' && (
          <g transform="translate(56, 36)">
            <rect x="4" y="8" width="100" height="52" rx="8" fill="#E8DFDC" stroke="#CFC4C0" strokeWidth="1.2" />
            <rect x="10" y="14" width="88" height="40" rx="5" fill="#F8F4F2" />
            <rect x="16" y="62" width="76" height="50" rx="8" fill="#2A1D24" />
            <circle cx="38" cy="87" r="14" fill={accent} />
            <circle cx="70" cy="87" r="14" fill="#D5B2A8" />
            <circle cx="35" cy="83" r="4" fill="#FFFFFF" opacity="0.2" />
          </g>
        )}

        {product.packaging === 'perfume' && (
          <g transform="translate(68, 22)">
            <rect x="28" y="4" width="28" height="24" rx="3" fill="#B5986D" />
            <rect x="31" y="7" width="6" height="18" fill="#FFFFFF" opacity="0.34" />
            <rect x="36" y="28" width="12" height="10" fill="#8C7351" />
            <polygon points="16,42 68,42 78,56 78,118 68,128 16,128 6,118 6,56" fill="#FFFFFF" opacity="0.78" stroke="#CFC7C1" strokeWidth="1.2" />
            <polygon points="18,56 66,56 70,64 70,114 64,120 20,120 14,114 14,64" fill={accent} opacity="0.32" />
            <line x1="42" y1="42" x2="42" y2="118" stroke="#8C7351" strokeWidth="1" opacity="0.45" />
            <rect x="24" y="72" width="36" height="32" rx="2" fill="#FAF9F7" opacity="0.95" />
            <line x1="30" y1="84" x2="54" y2="84" stroke="#1D171A" strokeWidth="1.5" opacity="0.7" />
            <line x1="33" y1="92" x2="51" y2="92" stroke={accent} strokeWidth="1.2" opacity="0.8" />
          </g>
        )}

        {product.packaging === 'tube' && (
          <g transform="translate(80, 18)">
            <polygon points="12,12 50,12 45,108 17,108" fill="#FAF9F7" stroke="#DCD5CF" strokeWidth="1.2" />
            <rect x="12" y="10" width="38" height="7" rx="1" fill={accent} />
            <rect x="17" y="42" width="28" height="36" rx="2" fill={accent} opacity="0.16" />
            <line x1="22" y1="54" x2="40" y2="54" stroke="#1D171A" strokeWidth="1.4" opacity="0.7" />
            <line x1="25" y1="62" x2="37" y2="62" stroke={accent} strokeWidth="1.2" opacity="0.85" />
            <rect x="20" y="108" width="22" height="24" rx="3" fill="#2A1D24" />
          </g>
        )}

        {product.packaging === 'oil' && (
          <g transform="translate(76, 18)">
            <rect x="27" y="4" width="14" height="20" rx="7" fill="#FAF9F7" stroke="#D3CDD0" />
            <rect x="18" y="22" width="32" height="16" rx="3" fill="#C9A87C" />
            <rect x="10" y="42" width="48" height="90" rx="12" fill={accent} opacity="0.85" />
            <rect x="17" y="46" width="7" height="82" rx="3" fill="#FFFFFF" opacity="0.34" />
            <rect x="16" y="76" width="36" height="34" rx="2" fill="#FAF9F7" opacity="0.93" />
            <line x1="23" y1="88" x2="45" y2="88" stroke="#1D171A" strokeWidth="1.4" opacity="0.7" />
            <line x1="26" y1="96" x2="42" y2="96" stroke={accent} strokeWidth="1.2" opacity="0.8" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function ProductVisual({ product, selectedHex, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    const isCutout = product.id.startsWith('br-');
    return (
      <div
        className={`relative w-full h-full overflow-hidden ${
          isCutout ? 'bg-white p-2 flex items-center justify-center' : 'bg-[#ECF1EB]'
        } ${className}`}
      >
        <img
          src={product.imageUrl}
          alt={`${product.brand} ${product.title}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
            isCutout ? 'object-contain' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <PackagingSvg product={product} selectedHex={selectedHex} />
    </div>
  );
}
