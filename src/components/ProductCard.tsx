import { useState } from 'react';
import { ArrowRight, Heart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
}

export function ProductCard({ product, onOpenDetail }: ProductCardProps) {
  const { wishlistIds, toggleWishlist, addToBag } = useStore();
  const [activeShadeIdx, setActiveShadeIdx] = useState(0);

  const selectedShade = product.shades?.[activeShadeIdx];
  const isWishlisted = wishlistIds.includes(product.id);
  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <article className="group flex flex-col transition-all duration-200 hover:-translate-y-0.5">
      {/* Soft sage rounded image frame matching reference */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#ECF1EB] border border-[#D6E0D5]/70">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block w-full h-full cursor-pointer text-left"
          aria-label={`View ${product.title}`}
        >
          <ProductVisual product={product} selectedHex={selectedShade?.hex} />
        </button>

        <button
          type="button"
          onClick={() => void toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          className={`absolute top-3 right-3 p-2 rounded-full bg-white/85 backdrop-blur-sm transition-colors cursor-pointer ${
            isWishlisted ? 'text-[#0D4023]' : 'text-[#495E51] hover:text-[#0D4023]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {(product.isExclusive || product.isNew) && (
          <span className="absolute top-3 left-3 text-[11px] font-medium tracking-[0.04em] bg-white/92 px-2.5 py-0.5 rounded-full text-[#0D4023]">
            {product.isExclusive ? 'Exclusive' : 'New Launch'}
          </span>
        )}
      </div>

      {/* Clean unboxed editorial metadata below card */}
      <div className="pt-3.5 px-1 flex flex-col flex-1">
        <p className="text-[11px] uppercase tracking-[0.08em] text-[#558056] font-medium truncate">
          {product.brand}
        </p>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-left mt-0.5 cursor-pointer"
        >
          <h3 className="font-sans text-[15px] font-semibold text-[#0D2B1B] leading-snug group-hover:text-[#0D4023] transition-colors line-clamp-1">
            {product.title}
          </h3>
        </button>

        <p className="text-[12.5px] text-[#495E51] leading-relaxed mt-1 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center gap-1.5 text-[11.5px] text-[#495E51] mt-2 tabular-nums">
          <span className="inline-flex items-center gap-0.5 text-[#0D4023] font-medium">
            <Star className="w-3 h-3 fill-[#0D4023] text-[#0D4023]" />
            {product.rating.toFixed(1)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{product.reviewCount.toLocaleString('en-IN')}</span>
          <span aria-hidden="true">·</span>
          <span>{discountPct}% ছাড়</span>
        </div>

        {/* Shade selector dots */}
        {product.shades && product.shades.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5">
            {product.shades.slice(0, 5).map((shade, idx) => (
              <button
                key={shade.name}
                type="button"
                title={shade.name}
                aria-label={`Select shade ${shade.name}`}
                onClick={() => setActiveShadeIdx(idx)}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  activeShadeIdx === idx
                    ? 'border-[#0D4023] scale-110 ring-1 ring-[#0D4023]/30'
                    : 'border-black/15 hover:scale-105'
                }`}
                style={{ backgroundColor: shade.hex }}
              />
            ))}
            {product.shades.length > 5 && (
              <span className="text-[11px] text-[#495E51] ml-0.5">
                +{product.shades.length - 5}
              </span>
            )}
          </div>
        )}

        {/* Price + Signature Circular Forest Arrow Add-to-Bag */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          <div className="tabular-nums flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-[#0D2B1B]">₹{product.price}</span>
            <span className="text-xs text-[#495E51] line-through">₹{product.mrp}</span>
          </div>

          <button
            type="button"
            onClick={() =>
              void addToBag(product, {
                shadeName: selectedShade?.name,
                shadeHex: selectedShade?.hex,
              })
            }
            aria-label={`Add ${product.title} to bag`}
            title="Add to Bag"
            className="w-9 h-9 rounded-full bg-[#0D4023] hover:bg-[#082B17] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
