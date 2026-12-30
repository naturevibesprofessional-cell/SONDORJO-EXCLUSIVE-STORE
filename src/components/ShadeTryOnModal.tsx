import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Product, ProductShade } from '../types/store';

interface ShadeTryOnModalProps {
  initialProduct?: Product | null;
  onClose: () => void;
}

const SKIN_TONES = [
  { id: 'fair', label: 'Fair', skin: '#F2D6C6', shadow: '#E2BCA8', blush: 0.42 },
  { id: 'light', label: 'Light', skin: '#E5BEA5', shadow: '#CF9E82', blush: 0.45 },
  { id: 'medium', label: 'Medium', skin: '#CFA07E', shadow: '#B58160', blush: 0.5 },
  { id: 'tan', label: 'Tan', skin: '#AD7A56', shadow: '#906040', blush: 0.55 },
  { id: 'deep', label: 'Deep', skin: '#7D5137', shadow: '#623C27', blush: 0.6 },
];

export function ShadeTryOnModal({ initialProduct, onClose }: ShadeTryOnModalProps) {
  const { addToBag } = useStore();
  const tryOnProducts = useMemo(
    () => PRODUCTS.filter((p) => p.tryOnType && p.shades && p.shades.length > 0),
    []
  );

  const [selectedProductId, setSelectedProductId] = useState(
    initialProduct?.tryOnType ? initialProduct.id : tryOnProducts[0]?.id || ''
  );
  const activeProduct =
    tryOnProducts.find((p) => p.id === selectedProductId) || tryOnProducts[0];

  const [selectedShade, setSelectedShade] = useState<ProductShade>(
    activeProduct?.shades?.[0] || { name: 'Royal Plum', hex: '#5D1F43', finish: 'Matte' }
  );
  const [skinId, setSkinId] = useState('medium');
  const [finishOverride, setFinishOverride] = useState<'Matte' | 'Satin' | 'Gloss'>(
    activeProduct?.shades?.[0]?.finish === 'Gloss'
      ? 'Gloss'
      : activeProduct?.shades?.[0]?.finish === 'Satin'
      ? 'Satin'
      : 'Matte'
  );

  const skin = SKIN_TONES.find((t) => t.id === skinId) || SKIN_TONES[2];

  const handleSelectProduct = (prod: Product) => {
    setSelectedProductId(prod.id);
    if (prod.shades?.[0]) {
      setSelectedShade(prod.shades[0]);
      setFinishOverride(
        prod.shades[0].finish === 'Gloss'
          ? 'Gloss'
          : prod.shades[0].finish === 'Satin'
          ? 'Satin'
          : 'Matte'
      );
    }
  };

  const lipColor = activeProduct?.tryOnType === 'lip' ? selectedShade.hex : '#AE6E6F';
  const cheekColor = activeProduct?.tryOnType === 'blush' ? selectedShade.hex : '#C27C7E';
  const cheekOpacity = activeProduct?.tryOnType === 'blush' ? skin.blush : 0.22;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2B1B]/55 backdrop-blur-[2px]">
      <div className="bg-[#FAFBF9] border border-[#D6E0D5] max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12">
        {/* Preview Pane */}
        <div className="md:col-span-6 bg-hero-mist p-6 sm:p-8 flex flex-col justify-between items-center relative">
          <div className="w-full flex items-center justify-between text-xs text-[#495E51] mb-4">
            <span>শেড স্টুডিও প্রিভিউ</span>
            <span>{skin.label} Undertone · {finishOverride}</span>
          </div>

          <div className="w-full max-w-[300px] aspect-[4/5] bg-white border border-[#D6E0D5] flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 280 340" className="w-full h-full" aria-label={`Shade preview for ${selectedShade.name}`}>
              <defs>
                <radialGradient id="cheekLeft" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={cheekColor} stopOpacity={cheekOpacity} />
                  <stop offset="100%" stopColor={cheekColor} stopOpacity="0" />
                </radialGradient>
                <radialGradient id="cheekRight" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={cheekColor} stopOpacity={cheekOpacity} />
                  <stop offset="100%" stopColor={cheekColor} stopOpacity="0" />
                </radialGradient>
                <radialGradient id="skinLight" cx="45%" cy="35%" r="65%">
                  <stop offset="0%" stopColor={skin.skin} />
                  <stop offset="100%" stopColor={skin.shadow} />
                </radialGradient>
                <linearGradient id="drapeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0D4023" />
                  <stop offset="100%" stopColor="#558056" />
                </linearGradient>
              </defs>

              <rect width="280" height="340" fill="#ECF1EB" />
              {/* Hair silhouette */}
              <path
                d="M42 150 C42 52 238 52 238 150 L246 310 L34 310 Z"
                fill="#16271D"
              />
              {/* Neck */}
              <rect x="110" y="250" width="60" height="72" rx="14" fill={skin.shadow} />
              {/* Face oval */}
              <path
                d="M68 148 C68 82 212 82 212 148 C212 222 178 274 140 276 C102 274 68 222 68 148 Z"
                fill="url(#skinLight)"
              />
              {/* Cheek blush */}
              <ellipse cx="96" cy="196" rx="28" ry="20" fill="url(#cheekLeft)" />
              <ellipse cx="184" cy="196" rx="28" ry="20" fill="url(#cheekRight)" />
              {/* Subtle brows */}
              <path d="M90 132 Q108 124 126 131" stroke="#1E3025" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <path d="M154 131 Q172 124 190 132" stroke="#1E3025" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              {/* Eyes closed-soft editorial */}
              <path d="M94 150 Q109 158 123 150" stroke="#1B2C22" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M157 150 Q171 158 186 150" stroke="#1B2C22" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {/* Nose line */}
              <path d="M140 156 L136 196 Q140 202 146 197" stroke={skin.shadow} strokeWidth="2" fill="none" strokeLinecap="round" />
              {/* Lips */}
              <path
                d="M108 228 C118 219 132 218 140 223 C148 218 162 219 172 228 C160 229 148 231 140 231 C132 231 120 229 108 228 Z"
                fill={lipColor}
                opacity={finishOverride === 'Gloss' ? 0.92 : finishOverride === 'Satin' ? 0.95 : 0.98}
              />
              <path
                d="M109 229 C121 247 159 247 171 229 C158 231 148 232 140 232 C132 232 122 231 109 229 Z"
                fill={lipColor}
                opacity={finishOverride === 'Gloss' ? 0.95 : 0.98}
              />
              {finishOverride !== 'Matte' && (
                <ellipse
                  cx="138"
                  cy="236"
                  rx={finishOverride === 'Gloss' ? 16 : 11}
                  ry={finishOverride === 'Gloss' ? 3.2 : 2}
                  fill="#FFFFFF"
                  opacity={finishOverride === 'Gloss' ? 0.45 : 0.22}
                />
              )}
              {/* Shoulders drape */}
              <path d="M32 340 C48 292 232 292 248 340 Z" fill="url(#drapeGrad)" />
            </svg>
          </div>

          <div className="w-full mt-4 flex items-center justify-between text-xs text-[#495E51]">
            <span>{activeProduct?.brand}</span>
            <span className="font-medium text-[#0D2B1B]">{selectedShade.name}</span>
          </div>
        </div>

        {/* Controls Pane */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-[#495E51] mb-1">Virtual Shade Try-On</p>
              <h2 className="font-serif text-3xl font-semibold text-[#0D2B1B] leading-tight">
                আপনার স্কিনটোনে শেড মিলিয়ে দেখুন
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shade try-on studio"
              className="p-2 text-[#495E51] hover:text-[#0D2B1B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Product Picker */}
          <div className="mb-5">
            <label className="block text-xs font-medium text-[#495E51] mb-2">
              Formula
            </label>
            <div className="flex flex-wrap gap-2">
              {tryOnProducts.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => handleSelectProduct(prod)}
                  className={`px-3 py-2 text-xs border transition-colors whitespace-nowrap cursor-pointer ${
                    activeProduct?.id === prod.id
                      ? 'border-transparent bg-brand-gradient text-white'
                      : 'border-[#D6E0D5] bg-white text-[#0D2B1B] hover:border-[#0D4023]'
                  }`}
                >
                  {prod.title}
                </button>
              ))}
            </div>
          </div>

          {/* Skin tone selector */}
          <div className="mb-5">
            <label className="block text-xs font-medium text-[#495E51] mb-2">
              Skin Tone
            </label>
            <div className="flex items-center gap-3">
              {SKIN_TONES.map((tone) => (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setSkinId(tone.id)}
                  className="flex flex-col items-center gap-1.5 cursor-pointer group"
                >
                  <span
                    className={`w-9 h-9 rounded-full border-2 transition-transform group-hover:scale-105 ${
                      skinId === tone.id ? 'border-[#0D4023] ring-2 ring-[#558056]/25' : 'border-white'
                    }`}
                    style={{ backgroundColor: tone.skin }}
                  />
                  <span className={`text-[11px] ${skinId === tone.id ? 'font-semibold text-[#0D2B1B]' : 'text-[#495E51]'}`}>
                    {tone.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Shade swatches */}
          <div className="mb-5">
            <label className="block text-xs font-medium text-[#495E51] mb-2">
              Shade — <span className="text-[#0D2B1B]">{selectedShade.name}</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(activeProduct?.shades || []).map((shade) => (
                <button
                  key={shade.name}
                  type="button"
                  onClick={() => setSelectedShade(shade)}
                  className={`flex items-center gap-2.5 p-2 border text-left transition-colors cursor-pointer ${
                    selectedShade.name === shade.name
                      ? 'border-[#0D4023] bg-white'
                      : 'border-[#D6E0D5] bg-[#FAFBF9] hover:border-[#558056]'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full shrink-0 border border-black/10"
                    style={{ backgroundColor: shade.hex }}
                  />
                  <span className="text-xs text-[#0D2B1B] truncate">{shade.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Finish toggle */}
          <div className="mb-8">
            <label className="block text-xs font-medium text-[#495E51] mb-2">
              Finish Preview
            </label>
            <div className="inline-flex border border-[#D6E0D5] bg-white p-1 gap-1">
              {(['Matte', 'Satin', 'Gloss'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFinishOverride(f)}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    finishOverride === f
                      ? 'bg-brand-gradient text-white'
                      : 'text-[#495E51] hover:text-[#0D2B1B]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Add to bag CTA */}
          {activeProduct && (
            <div className="mt-auto pt-4 border-t border-[#D6E0D5] flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#0D2B1B] tabular-nums">
                  ₹{activeProduct.price}
                  <span className="ml-2 text-xs font-normal text-[#495E51] line-through">
                    ₹{activeProduct.mrp}
                  </span>
                </p>
                <p className="text-xs text-[#495E51]">শেড: {selectedShade.name}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  void addToBag(activeProduct, {
                    shadeName: selectedShade.name,
                    shadeHex: selectedShade.hex,
                  });
                  onClose();
                }}
                className="px-6 py-3 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity cursor-pointer whitespace-nowrap"
              >
                Add Shade to Bag
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
