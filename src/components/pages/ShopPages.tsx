import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Gift,
  Leaf,
  Search,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import { BRAND_DIRECTORY, NATURE_VIBES_INFO } from '../../data/brands';
import { CATEGORIES, COMBO_PRICE, PRODUCTS, PROMO_CODES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import type { CategoryId, Product, SortOption } from '../../types/store';
import { ProductCard } from '../ProductCard';
import { BrandsDirectorySection } from '../BrandsDirectorySection';

export type PageId =
  | 'home'
  | 'categories'
  | 'brands'
  | 'nature-vibes'
  | 'offers'
  | 'special-offers'
  | 'new-launches'
  | 'about'
  | 'contact'
  | 'shipping-returns'
  | 'privacy'
  | 'terms';

function PageBreadcrumb({
  label,
  onGoHome,
}: {
  label: string;
  onGoHome: () => void;
}) {
  return (
    <div className="flex items-center gap-2 text-xs text-[#495E51] mb-4">
      <button
        type="button"
        onClick={onGoHome}
        className="inline-flex items-center gap-1 hover:text-[#0D4023] cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        হোম
      </button>
      <span aria-hidden="true">/</span>
      <span className="text-[#0D2B1B] font-medium">{label}</span>
    </div>
  );
}

/* 1. Categories Page */
export function CategoriesPage({
  initialCategory,
  onSelectCategory,
  onOpenDetail,
  onGoHome,
}: {
  initialCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenDetail: (p: Product) => void;
  onGoHome: () => void;
}) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (initialCategory !== 'all' && p.category !== initialCategory) return false;
      if (q && !`${p.brand} ${p.title} ${p.subCategory} ${p.description}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
    switch (sortBy) {
      case 'price_asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price_desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
      case 'discount':
        return [...list].sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
      default:
        return list;
    }
  }, [initialCategory, search, sortBy]);

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <PageBreadcrumb label="Categories" onGoHome={onGoHome} />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-[#558056] font-medium mb-1">সকল বিভাগসমূহ</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2B1B]">
            Shop by Category
          </h1>
          <p className="text-sm text-[#495E51] mt-2 max-w-xl">
            মেকআপ, স্কিনকেয়ার, হেয়ারকেয়ার, পারফিউম ও পুরুষদের গ্রুমিং — আপনার প্রয়োজনীয় প্রতিটি ক্যাটাগরি থেকে বেছে নিন আসল বিউটি পণ্য।
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#495E51] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="প্রোডাক্ট খুঁজুন..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
          />
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`p-4 text-left border transition-colors cursor-pointer flex flex-col justify-between min-h-[120px] ${
            initialCategory === 'all'
              ? 'bg-[#0D4023] text-white border-[#0D4023]'
              : 'bg-[#ECF1EB] text-[#0D2B1B] border-[#D6E0D5] hover:border-[#0D4023]'
          }`}
        >
          <p className="font-serif text-2xl font-semibold">All</p>
          <p className={`text-xs ${initialCategory === 'all' ? 'text-white/85' : 'text-[#495E51]'}`}>
            {PRODUCTS.length}টি সম্পূর্ণ পণ্য
          </p>
        </button>
        {CATEGORIES.map((cat) => {
          const active = initialCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`text-left border transition-colors cursor-pointer overflow-hidden flex flex-col ${
                active
                  ? 'border-[#0D4023] ring-1 ring-[#0D4023] bg-white'
                  : 'border-[#D6E0D5] bg-white hover:border-[#558056]'
              }`}
            >
              <div className="aspect-[16/10] w-full bg-[#ECF1EB] overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-[#0D2B1B]">{cat.label}</p>
                <p className="text-[11px] text-[#558056]">{cat.countLabel}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#D6E0D5]">
        <p className="text-xs text-[#495E51] tabular-nums">{items.length}টি প্রোডাক্ট দেখানো হচ্ছে</p>
        <select
          aria-label="Sort category products"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="px-3 py-2 text-xs bg-white border border-[#D6E0D5] text-[#0D2B1B] focus:outline-none focus:border-[#0D4023] cursor-pointer"
        >
          <option value="featured">Sort: Featured</option>
          <option value="rating">Highest Rated</option>
          <option value="discount">Biggest Savings</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-[#D6E0D5] p-12 text-center">
          <p className="font-serif text-2xl text-[#0D2B1B] mb-2">কোনো মিল পাওয়া যায়নি</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              onSelectCategory('all');
            }}
            className="mt-2 px-5 py-2.5 bg-brand-gradient text-white text-xs font-medium cursor-pointer"
          >
            সব প্রোডাক্ট দেখুন
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.slice(0, visibleCount).map((p) => (
              <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} />
            ))}
          </div>
          {visibleCount < items.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + 24)}
                className="px-7 py-3 bg-white border border-[#0D4023] text-[#0D4023] hover:bg-[#0D4023] hover:text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                আরও প্রোডাক্ট দেখুন ({items.length - visibleCount}টি বাকি)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* 2. Brands Page */
export function BrandsPage({
  onSelectBrand,
  onJumpToNatureVibes,
  onGoHome,
}: {
  onSelectBrand: (brand: string) => void;
  onJumpToNatureVibes: () => void;
  onGoHome: () => void;
}) {
  return (
    <div className="py-8 md:py-12">
      <div className="max-w-[1280px] mx-auto px-6">
        <PageBreadcrumb label="Brands (53)" onGoHome={onGoHome} />
        <div className="mb-4">
          <p className="text-xs text-[#558056] font-medium mb-1">বিশ্বস্ত ব্র্যান্ড ডিরেক্টরি</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2B1B]">
            All {BRAND_DIRECTORY.length} Beauty & Ayurveda Brands
          </h1>
          <p className="text-sm text-[#495E51] mt-2 max-w-2xl">
            ভারতের সেরা মেকআপ, স্কিনকেয়ার, হেয়ারকেয়ার, পারফিউম এবং আয়ুর্বেদিক ব্র্যান্ডগুলো এক ছাদের নিচে। Special Category হিসেবে থাকছে Nature Vibes (naturevibes.co.in)।
          </p>
        </div>
      </div>

      <BrandsDirectorySection
        onSelectBrand={onSelectBrand}
        onJumpToNatureVibes={onJumpToNatureVibes}
      />
    </div>
  );
}

/* 3. Dedicated Nature Vibes Special Page */
export function NatureVibesPage({
  onOpenDetail,
  onGoHome,
}: {
  onOpenDetail: (p: Product) => void;
  onGoHome: () => void;
}) {
  const [range, setRange] = useState<string>('all');
  const nvProducts = useMemo(() => PRODUCTS.filter((p) => p.isSpecialPartner), []);
  const ranges = useMemo(
    () => ['all', ...Array.from(new Set(nvProducts.map((p) => p.subCategory)))],
    [nvProducts]
  );
  const visible = useMemo(
    () => (range === 'all' ? nvProducts : nvProducts.filter((p) => p.subCategory === range)),
    [nvProducts, range]
  );

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <PageBreadcrumb label="Nature Vibes Special" onGoHome={onGoHome} />

      {/* Editorial Hero with Real Product Showcase */}
      <div className="bg-hero-mist border border-[#C8D6C6] rounded-2xl p-6 sm:p-10 mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={NATURE_VIBES_INFO.logoUrl}
                alt="Nature Vibes Professional logo"
                className="w-20 h-20 rounded-2xl object-contain bg-white p-1.5 border border-[#C8D6C6] shadow-sm shrink-0"
              />
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0D4023] mb-1">
                  <Leaf className="w-3.5 h-3.5 fill-[#0D4023]" />
                  {NATURE_VIBES_INFO.badge} · {nvProducts.length}টি আসল প্রোডাক্ট
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0D2B1B] leading-[1.08]">
                  <span className="text-[#0D4023]">{NATURE_VIBES_INFO.name}</span>{' '}
                  <span className="text-[#558056]">Professional</span>
                </h1>
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#2C4235] leading-relaxed mt-4 max-w-2xl">
              {NATURE_VIBES_INFO.description}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4 text-xs font-medium text-[#0D4023]">
              {NATURE_VIBES_INFO.highlights.map((h) => (
                <span key={h} className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> {h}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href={NATURE_VIBES_INFO.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D4023] hover:bg-[#082B17] text-white text-sm font-medium rounded-md transition-colors"
              >
                Visit naturevibes.co.in
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onGoHome}
                className="px-6 py-3 border border-[#0D4023] text-[#0D4023] text-sm font-medium rounded-md hover:bg-white/70 transition-colors cursor-pointer"
              >
                Browse Full Store
              </button>
            </div>
          </div>

          {/* 4 Featured Studio Photos Mosaic */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              '/assets/aistudio/27_9c3c3c55.jpg',
              '/assets/aistudio/19_391ddbd9.jpg',
              '/assets/aistudio/28_701f50b5.jpg',
              '/assets/aistudio/35_2859a9f1.jpg',
            ].map((src, i) => (
              <div key={src} className="aspect-square rounded-xl overflow-hidden border border-white shadow-sm bg-white">
                <img
                  src={src}
                  alt={`Nature Vibes featured product ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Range Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs text-[#558056] font-medium mb-1">সম্পূর্ণ Nature Vibes ক্যাটালগ</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
            Explore by Range ({visible.length})
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {ranges.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                range === r
                  ? 'bg-[#0D4023] text-white border-[#0D4023]'
                  : 'bg-white text-[#495E51] border-[#D6E0D5] hover:border-[#0D4023]'
              }`}
            >
              {r === 'all' ? `All (${nvProducts.length})` : r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} />
        ))}
      </div>
    </div>
  );
}

/* 4. Offers Page */
export function OffersPage({
  onOpenCombo,
  onOpenDetail,
  onOpenSpecialOffers,
  onGoHome,
}: {
  onOpenCombo: () => void;
  onOpenDetail: (p: Product) => void;
  onOpenSpecialOffers: () => void;
  onGoHome: () => void;
}) {
  const { showToast } = useStore();
  const [zone, setZone] = useState<'all' | 'under399' | 'under499' | 'high_discount'>('all');
  const [visibleCount, setVisibleCount] = useState(24);

  const deals = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (zone === 'under399') return p.price <= 399;
      if (zone === 'under499') return p.price <= 499;
      if (zone === 'high_discount') return (p.mrp - p.price) / p.mrp >= 0.2;
      return true;
    });
    return [...list].sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
  }, [zone]);

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    showToast(`কুপন কোড "${code}" কপি হয়েছে!`);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <PageBreadcrumb label="Offers" onGoHome={onGoHome} />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-[#558056] font-medium mb-1">সেরা ডিল ও ছাড়</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2B1B]">
            Offers & Budget Zones
          </h1>
          <p className="text-sm text-[#495E51] mt-2">
            সবচেয়ে সাশ্রয়ী দাম, কম্বো অফার এবং সীমিত সময়ের ডিসকাউন্ট কালেকশন এক জায়গায়।
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenSpecialOffers}
          className="px-5 py-2.5 bg-[#0D4023] text-white text-xs font-medium rounded-md hover:bg-[#082B17] cursor-pointer whitespace-nowrap self-start md:self-auto"
        >
          View Special Offer Coupons
        </button>
      </div>

      {/* Promo Codes Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {Object.entries(PROMO_CODES).map(([code, info]) => (
          <div
            key={code}
            className="bg-white border border-[#D6E0D5] p-5 flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs text-[#558056] font-medium flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" /> কুপন কোড
              </p>
              <p className="font-serif text-2xl font-bold text-[#0D4023] mt-1">{code}</p>
              <p className="text-xs text-[#495E51] mt-1">{info.label}</p>
            </div>
            <button
              type="button"
              onClick={() => copyCode(code)}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#ECF1EB] hover:bg-[#0D4023] hover:text-white text-[#0D4023] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy
            </button>
          </div>
        ))}
      </div>

      {/* Combo CTA */}
      <div className="bg-brand-gradient text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-white/85">Combo Value Offer</p>
          <h2 className="font-serif text-3xl font-semibold mt-1">
            Any 3 Essentials for ₹{COMBO_PRICE}
          </h2>
          <p className="text-xs text-white/90 mt-1">
            নিজের পছন্দমতো ৩টি পণ্য বেছে নিয়ে কম্বো বক্স তৈরি করুন — সাথে ফ্রি ডেলিভারি।
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCombo}
          className="px-6 py-3 bg-white text-[#0D4023] text-xs font-semibold hover:bg-[#ECF1EB] cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          Build Combo Box
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {(
          [
            { id: 'all', label: 'All Deals' },
            { id: 'under399', label: 'Under ₹399' },
            { id: 'under499', label: 'Under ₹499' },
            { id: 'high_discount', label: '20%+ Off' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setZone(tab.id)}
            className={`px-4 py-2 text-xs font-medium border cursor-pointer transition-colors ${
              zone === tab.id
                ? 'bg-[#0D4023] border-[#0D4023] text-white'
                : 'bg-white border-[#D6E0D5] text-[#495E51] hover:border-[#0D4023]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {deals.slice(0, visibleCount).map((p) => (
          <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} />
        ))}
      </div>
      {visibleCount < deals.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + 24)}
            className="px-7 py-3 bg-white border border-[#0D4023] text-[#0D4023] hover:bg-[#0D4023] hover:text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
          >
            আরও অফার দেখুন ({deals.length - visibleCount}টি বাকি)
          </button>
        </div>
      )}
    </div>
  );
}

/* 5. Dedicated Special Offer Page (replaces Elite) */
export function SpecialOffersPage({
  onOpenDetail,
  onOpenCombo,
  onOpenNatureVibes,
  onOpenAccount,
  onGoHome,
}: {
  onOpenDetail: (p: Product) => void;
  onOpenCombo: () => void;
  onOpenNatureVibes: () => void;
  onOpenAccount: () => void;
  onGoHome: () => void;
}) {
  const { showToast, profile } = useStore();
  const [visibleCount, setVisibleCount] = useState(24);
  const specialProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.isExclusive || p.isSpecialPartner || (p.mrp - p.price) / p.mrp >= 0.22),
    []
  );

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    showToast(`স্পেশাল কোড "${code}" কপি হয়েছে!`);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <PageBreadcrumb label="Special Offer" onGoHome={onGoHome} />

      {/* Special Offer Hero */}
      <div className="bg-brand-gradient text-white rounded-2xl p-8 sm:p-12 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/90 mb-3">
              <Sparkles className="w-4 h-4" />
              SONDORJO Special Offer Zone
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Exclusive Savings, Free Delivery & Curated Member Deals
            </h1>
            <p className="text-sm text-white/90 leading-relaxed mt-4">
              স্পেশাল কুপন <strong className="text-white">SPECIAL20</strong> দিয়ে ₹1,199-এর ওপর ২০% ছাড় পান, প্রতিটি ₹499+ অর্ডারে ফ্রি এক্সপ্রেস ডেলিভারি এবং Nature Vibes আয়ুর্বেদিক কালেকশনে বিশেষ সুবিধা উপভোগ করুন।
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <button
                type="button"
                onClick={() => copyCode('SPECIAL20')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0D4023] text-sm font-semibold rounded-md hover:bg-[#ECF1EB] cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                Copy Code: SPECIAL20
              </button>
              <button
                type="button"
                onClick={onOpenAccount}
                className="px-6 py-3 border border-white/60 text-white text-sm font-medium rounded-md hover:bg-white/10 cursor-pointer"
              >
                {profile?.eliteMember ? 'Free Delivery Active ✓' : 'Activate Free Delivery'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:w-80 shrink-0">
            <div className="bg-white/10 border border-white/20 rounded-lg p-4 flex items-center gap-3">
              <Truck className="w-5 h-5 text-white shrink-0" />
              <div>
                <p className="text-sm font-semibold">ফ্রি এক্সপ্রেস ডেলিভারি</p>
                <p className="text-xs text-white/80">সদস্যদের প্রতিটি অর্ডারে ফ্রি</p>
              </div>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-lg p-4 flex items-center gap-3">
              <Gift className="w-5 h-5 text-white shrink-0" />
              <div>
                <p className="text-sm font-semibold">কম্বো প্যাক ₹{COMBO_PRICE}</p>
                <p className="text-xs text-white/80">যেকোনো ৩টি প্রিয় প্রোডাক্ট</p>
              </div>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-lg p-4 flex items-center gap-3">
              <Leaf className="w-5 h-5 text-white shrink-0" />
              <div>
                <p className="text-sm font-semibold">Nature Vibes Special</p>
                <p className="text-xs text-white/80">১০০% আয়ুর্বেদিক প্রফেশনাল কেয়ার</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Special Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <button
          type="button"
          onClick={onOpenCombo}
          className="text-left p-6 bg-[#ECF1EB] border border-[#D6E0D5] hover:border-[#0D4023] transition-colors cursor-pointer"
        >
          <p className="text-xs font-semibold text-[#558056] uppercase tracking-[0.08em]">Combo Box</p>
          <p className="font-serif text-2xl font-semibold text-[#0D2B1B] mt-1">
            Build Any 3 for ₹{COMBO_PRICE}
          </p>
          <p className="text-xs text-[#495E51] mt-1">লিপস্টিক, সানস্ক্রিন ও হেয়ার কেয়ার একসাথে সেভ করুন।</p>
        </button>
        <button
          type="button"
          onClick={onOpenNatureVibes}
          className="text-left p-6 bg-[#ECF1EB] border border-[#D6E0D5] hover:border-[#0D4023] transition-colors cursor-pointer"
        >
          <p className="text-xs font-semibold text-[#558056] uppercase tracking-[0.08em]">Special Category</p>
          <p className="font-serif text-2xl font-semibold text-[#0D2B1B] mt-1">
            Explore Nature Vibes Ayurvedic Edit
          </p>
          <p className="text-xs text-[#495E51] mt-1">তুলসী-চন্দন অ্যাকনে কেয়ার, অ্যালো টি ট্রি জেল ও ন্যাচারাল উবটান।</p>
        </button>
      </div>

      {/* Special Offer Products */}
      <div className="mb-6">
        <p className="text-xs text-[#558056] font-medium mb-1">বিশেষ ছাড় ও এক্সক্লুসিভ</p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
          Top Special Offer Picks ({specialProducts.length})
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {specialProducts.slice(0, visibleCount).map((p) => (
          <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} />
        ))}
      </div>
      {visibleCount < specialProducts.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + 24)}
            className="px-7 py-3 bg-white border border-[#0D4023] text-[#0D4023] hover:bg-[#0D4023] hover:text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
          >
            আরও স্পেশাল প্রোডাক্ট দেখুন ({specialProducts.length - visibleCount}টি বাকি)
          </button>
        </div>
      )}
    </div>
  );
}

/* 6. New Launches Page */
export function NewLaunchesPage({
  onOpenDetail,
  onGoHome,
}: {
  onOpenDetail: (p: Product) => void;
  onGoHome: () => void;
}) {
  const newProducts = PRODUCTS.filter((p) => p.isNew);
  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <PageBreadcrumb label="New Launches" onGoHome={onGoHome} />
      <div className="mb-8">
        <p className="text-xs text-[#558056] font-medium mb-1">নতুন এসেছে</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2B1B]">
          New Launches & Fresh Arrivals
        </h1>
        <p className="text-sm text-[#495E51] mt-2 max-w-2xl">
          সদ্য আসা স্কিনকেয়ার সিরাম, লিপ কালেকশন ও Nature Vibes-এর নতুন আয়ুর্বেদিক প্রোডাক্টগুলো সবার আগে দেখুন।
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {newProducts.map((p) => (
          <ProductCard key={p.id} product={p} onOpenDetail={onOpenDetail} />
        ))}
      </div>
    </div>
  );
}
