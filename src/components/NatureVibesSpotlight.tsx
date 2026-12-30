import { ArrowRight, ExternalLink, Leaf } from 'lucide-react';
import { NATURE_VIBES_INFO } from '../data/brands';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface NatureVibesSpotlightProps {
  onOpenDetail: (product: Product) => void;
  onViewAll?: () => void;
}

export function NatureVibesSpotlight({ onOpenDetail, onViewAll }: NatureVibesSpotlightProps) {
  const allNv = PRODUCTS.filter((p) => p.isSpecialPartner);
  const featured = allNv.filter((p) => p.isBestseller).slice(0, 8);
  const displayItems = featured.length >= 4 ? featured : allNv.slice(0, 8);

  return (
    <section
      id="nature-vibes-special"
      className="max-w-[1280px] mx-auto px-6 py-8 md:py-12 scroll-mt-20"
    >
      <div className="bg-hero-mist border border-[#C8D6C6] rounded-2xl p-6 sm:p-10">
        {/* Top Feature Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C8D6C6]">
          <div className="flex flex-col sm:flex-row items-start gap-5 max-w-2xl">
            <img
              src={NATURE_VIBES_INFO.logoUrl}
              alt="Nature Vibes Professional logo"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain bg-white p-1.5 border border-[#C8D6C6] shadow-sm shrink-0"
            />
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0D4023] mb-2">
                <Leaf className="w-4 h-4 fill-[#0D4023]" />
                {NATURE_VIBES_INFO.badge} · {allNv.length}টি আসল প্রোডাক্ট
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0D2B1B] leading-tight">
                <span className="text-[#0D4023]">{NATURE_VIBES_INFO.name}</span>{' '}
                <span className="text-[#558056]">Professional Edit</span>
              </h2>
            <p className="text-sm sm:text-[15px] text-[#2C4235] leading-relaxed mt-3">
              {NATURE_VIBES_INFO.description}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-[#0D4023] font-medium">
              {NATURE_VIBES_INFO.highlights.map((h) => (
                <span key={h}>· {h}</span>
              ))}
            </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 self-start lg:self-auto shrink-0">
            {onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D4023] hover:bg-[#082B17] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                View All {allNv.length} Products
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <a
              href={NATURE_VIBES_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#0D4023] text-[#0D4023] hover:bg-white/70 text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              naturevibes.co.in
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 8 Featured Real-Photo Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {displayItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
