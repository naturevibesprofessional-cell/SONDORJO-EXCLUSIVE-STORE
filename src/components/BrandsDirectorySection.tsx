import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import {
  BRAND_DIRECTORY,
  BRAND_GROUP_LABELS,
  NATURE_VIBES_INFO,
  type BrandGroup,
} from '../data/brands';
import { BRAND_HERO_IMAGES, UPLOADED_BRAND_PRODUCTS } from '../data/brandCatalogProducts';

interface BrandsDirectorySectionProps {
  onSelectBrand: (brandName: string) => void;
  onJumpToNatureVibes: () => void;
}

const BRAND_PRODUCT_COUNTS: Record<string, number> = UPLOADED_BRAND_PRODUCTS.reduce<Record<string, number>>(
  (acc, item) => {
    acc[item.brand] = (acc[item.brand] || 0) + 1;
    return acc;
  },
  {}
);

export function BrandsDirectorySection({
  onSelectBrand,
  onJumpToNatureVibes,
}: BrandsDirectorySectionProps) {
  const [group, setGroup] = useState<BrandGroup>('all');
  const [query, setQuery] = useState('');

  const visibleBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRAND_DIRECTORY.filter((b) => {
      if (group !== 'all' && b.group !== group) return false;
      if (q && !`${b.name} ${b.tagline}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [group, query]);

  return (
    <section id="all-brands" className="bg-white border-y border-[#D6E0D5] my-6 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs text-[#558056] font-medium mb-1">৫৩টি জনপ্রিয় ব্র্যান্ড</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
              Shop by Brands
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#495E51] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ব্র্যান্ডের নাম খুঁজুন (যেমন: Lakmé, Plum)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAFBF9] border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
            />
          </div>
        </div>

        {/* Special Category Pin: Nature Vibes */}
        <div className="mb-6 p-5 bg-hero-mist border border-[#C8D6C6] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={NATURE_VIBES_INFO.logoUrl}
              alt="Nature Vibes Professional logo"
              className="w-12 h-12 rounded-xl object-contain bg-white p-1 border border-[#C8D6C6] shadow-sm shrink-0"
            />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#0D4023]">
                {NATURE_VIBES_INFO.badge}
              </p>
              <p className="font-serif text-xl font-semibold text-[#0D2B1B] mt-0.5">
                {NATURE_VIBES_INFO.name} — {NATURE_VIBES_INFO.title}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJumpToNatureVibes}
              className="px-4 py-2 bg-[#0D4023] hover:bg-[#082B17] text-white text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              View Products
            </button>
            <a
              href={NATURE_VIBES_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#0D4023] text-[#0D4023] hover:bg-[#0D4023]/5 text-xs font-medium rounded-md transition-colors whitespace-nowrap"
            >
              naturevibes.co.in
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Group filter tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {BRAND_GROUP_LABELS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroup(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-medium border rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                group === tab.id
                  ? 'bg-[#0D4023] border-[#0D4023] text-white'
                  : 'bg-[#FAFBF9] border-[#D6E0D5] text-[#495E51] hover:border-[#0D4023] hover:text-[#0D2B1B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <span className="ml-auto text-xs text-[#495E51] tabular-nums">
            {visibleBrands.length}টি ব্র্যান্ড
          </span>
        </div>

        {/* Responsive 53-Brand Grid */}
        {visibleBrands.length === 0 ? (
          <p className="text-sm text-[#495E51] py-8 text-center">
            এই নামে কোনো ব্র্যান্ড পাওয়া যায়নি। অন্য নাম লিখে চেষ্টা করুন।
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {visibleBrands.map((b) => {
              const thumb = BRAND_HERO_IMAGES[b.name];
              const count = BRAND_PRODUCT_COUNTS[b.name] || 0;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onSelectBrand(b.name)}
                  className="group text-left p-3 bg-[#FAFBF9] border border-[#D6E0D5] rounded-lg hover:border-[#0D4023] hover:bg-[#ECF1EB]/60 transition-colors cursor-pointer flex flex-col justify-between min-h-[120px]"
                >
                  <div className="flex items-start gap-2.5">
                    {thumb ? (
                      <div className="w-11 h-11 rounded-md bg-white border border-[#E2EAE1] overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                        <img
                          src={thumb}
                          alt={b.name}
                          loading="lazy"
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                        />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-md bg-[#ECF1EB] border border-[#D6E0D5] shrink-0 flex items-center justify-center font-serif text-base font-bold text-[#0D4023]">
                        {b.name.charAt(0)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-sans text-[13px] font-semibold text-[#0D2B1B] leading-snug line-clamp-1">
                        {b.name}
                      </p>
                      <p className="text-[11px] text-[#495E51] mt-0.5 leading-snug line-clamp-2">
                        {b.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#E6ECE5]">
                    <p className="text-[10.5px] font-medium text-[#0D4023] truncate">{b.offer}</p>
                    <span className="text-[10px] font-medium text-[#558056] whitespace-nowrap shrink-0">
                      {count > 0 ? `${count}টি পণ্য` : 'শীঘ্রই আসছে'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
