import { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { COMBO_PRICE, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

interface ComboBuilderModalProps {
  onClose: () => void;
}

export function ComboBuilderModal({ onClose }: ComboBuilderModalProps) {
  const { addComboToBag } = useStore();
  const eligible = useMemo(() => PRODUCTS.filter((p) => p.isComboEligible), []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const selectedProducts = useMemo(
    () => selectedIds.map((id) => eligible.find((p) => p.id === id)).filter(Boolean) as typeof eligible,
    [eligible, selectedIds]
  );

  const mrpSum = selectedProducts.reduce((acc, p) => acc + p.mrp, 0);
  const savings = Math.max(0, mrpSum - COMBO_PRICE);

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2B1B]/55 backdrop-blur-[2px]">
      <div className="bg-[#FAFBF9] border border-[#D6E0D5] max-w-4xl w-full max-h-[90vh] flex flex-col">
        <div className="px-6 py-5 border-b border-[#D6E0D5] flex items-start justify-between gap-4 bg-hero-mist">
          <div>
            <p className="text-xs text-[#495E51] mb-1">ভ্যালু বান্ডেল বিল্ডার</p>
            <h2 className="font-serif text-3xl font-semibold text-[#0D2B1B] leading-tight">
              যেকোনো ৩টি প্রোডাক্ট বেছে নিন মাত্র ₹{COMBO_PRICE}-এ
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close combo builder"
            className="p-2 text-[#495E51] hover:text-[#0D2B1B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-4 flex-1">
          {eligible.map((product) => {
            const isSelected = selectedIds.includes(product.id);
            const isDisabled = !isSelected && selectedIds.length >= 3;
            return (
              <button
                key={product.id}
                type="button"
                disabled={isDisabled}
                onClick={() => toggleProduct(product.id)}
                className={`group text-left bg-white border transition-colors flex flex-col cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  isSelected ? 'border-[#0D4023] ring-1 ring-[#558056]' : 'border-[#D6E0D5] hover:border-[#558056]'
                }`}
              >
                <div className="aspect-[4/3] w-full relative overflow-hidden">
                  <ProductVisual product={product} />
                  {isSelected && (
                    <span className="absolute top-2.5 right-2.5 w-6 h-6 bg-brand-gradient text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div className="p-3.5 flex flex-col flex-1">
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#495E51] truncate">
                    {product.brand}
                  </p>
                  <p className="text-sm font-semibold text-[#0D2B1B] mt-0.5 line-clamp-1">
                    {product.title}
                  </p>
                  <p className="text-xs text-[#495E51] tabular-nums mt-auto pt-2">
                    MRP ₹{product.mrp} · {product.volume}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="px-6 py-4 bg-white border-t border-[#D6E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm text-[#0D2B1B]">
            <span className="font-semibold tabular-nums">৩টির মধ্যে {selectedIds.length}টি নির্বাচিত</span>
            {selectedIds.length === 3 && (
              <span className="ml-3 text-[#0D4023] tabular-nums">
                মোট সাশ্রয় ₹{savings} (MRP ₹{mrpSum})
              </span>
            )}
          </div>
          <button
            type="button"
            disabled={selectedIds.length !== 3}
            onClick={() => {
              void addComboToBag(selectedProducts);
              onClose();
            }}
            className="px-6 py-3 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            Add Combo to Bag · ₹{COMBO_PRICE}
          </button>
        </div>
      </div>
    </div>
  );
}
