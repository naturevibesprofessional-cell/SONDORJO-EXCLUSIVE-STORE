import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, Leaf, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { BRAND_DIRECTORY, NATURE_VIBES_INFO } from '../data/brands';
import { CATEGORIES, COMBO_PRICE, PRODUCTS } from '../data/catalog';
import type { CategoryId } from '../types/store';
import type { PageId } from './pages/ShopPages';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderNavProps {
  currentPage: PageId;
  cartCount: number;
  selectedCategory: CategoryId;
  onResetHome: () => void;
  onNavigate: (page: PageId) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectBrand: (brand: string) => void;
  onOpenNatureVibes: () => void;
  onOpenNew: () => void;
  onOpenCombo: () => void;
  onOpenSpecialOffers: () => void;
  onOpenBag: () => void;
}

const CATEGORY_GROUPS = CATEGORIES.map((cat) => {
  const subs = Array.from(
    new Set(PRODUCTS.filter((p) => p.category === cat.id).map((p) => p.subCategory))
  );
  return { ...cat, subs };
});

export function HeaderNav({
  currentPage,
  cartCount,
  selectedCategory,
  onResetHome,
  onNavigate,
  onSelectCategory,
  onSelectBrand,
  onOpenNatureVibes,
  onOpenNew,
  onOpenCombo,
  onOpenSpecialOffers,
  onOpenBag,
}: HeaderNavProps) {
  const [openMenu, setOpenMenu] = useState<'categories' | 'brands' | null>(null);
  const [brandSearch, setBrandSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const filteredBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    if (!q) return BRAND_DIRECTORY;
    return BRAND_DIRECTORY.filter((b) => b.name.toLowerCase().includes(q));
  }, [brandSearch]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#FAFBF9]/95 backdrop-blur-sm border-b border-[#D6E0D5]"
    >
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Full Brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpenMenu(null);
            onResetHome();
          }}
          className="inline-flex items-center gap-2 font-serif text-base sm:text-lg lg:text-xl font-bold tracking-[0.06em] text-[#0D4023] whitespace-nowrap shrink-0"
        >
          <Leaf className="w-4 h-4 sm:w-5 sm:h-5 fill-[#0D4023] text-[#0D4023] shrink-0" aria-hidden="true" />
          SONDORJO EXCLUSIVE STORE
        </a>

        {/* Zone 2: 5 menu links — Nature Vibes FIRST, Special Offer replaces Elite */}
        <nav
          aria-label="Primary store menu"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#495E51]"
        >
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              onOpenNatureVibes();
            }}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer font-semibold ${
              currentPage === 'nature-vibes'
                ? 'text-[#0D4023] underline underline-offset-4'
                : 'text-[#0D4023] hover:text-[#558056]'
            }`}
          >
            <img
              src={NATURE_VIBES_INFO.logoUrl}
              alt="Nature Vibes logo"
              className="w-5 h-5 rounded-full object-contain bg-white border border-[#D6E0D5] shrink-0"
            />
            Nature Vibes
          </button>

          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'categories' ? null : 'categories'))}
            aria-expanded={openMenu === 'categories'}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#0D2B1B] ${
              openMenu === 'categories' || currentPage === 'categories' || selectedCategory !== 'all'
                ? 'text-[#0D4023]'
                : ''
            }`}
          >
            Categories
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'categories' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'brands' ? null : 'brands'))}
            aria-expanded={openMenu === 'brands'}
            className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#0D2B1B] ${
              openMenu === 'brands' || currentPage === 'brands' ? 'text-[#0D4023]' : ''
            }`}
          >
            Brands
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'brands' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              onNavigate('offers');
            }}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#0D2B1B] ${
              currentPage === 'offers' ? 'text-[#0D4023] font-semibold' : ''
            }`}
          >
            Offers
          </button>

          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              onOpenSpecialOffers();
            }}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:text-[#0D2B1B] ${
              currentPage === 'special-offers' ? 'text-[#0D4023] font-semibold' : ''
            }`}
          >
            Special Offer
          </button>
        </nav>

        {/* Zone 3: Install App (when available) + Bag + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <PWAInstallButton compact />
          </div>
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gradient bg-brand-gradient-hover text-white text-xs font-medium rounded-md transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="tabular-nums">
              {cartCount > 0 ? `Bag (${cartCount})` : 'Bag'}
            </span>
          </button>

          <button
            type="button"
            aria-label="Toggle mobile menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 border border-[#D6E0D5] bg-white text-[#0D2B1B] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Categories Mega-Menu */}
      {openMenu === 'categories' && (
        <div className="hidden md:block absolute left-0 right-0 top-full bg-white border-b border-[#D6E0D5] shadow-[0_20px_40px_rgba(13,43,27,0.10)]">
          <div className="max-w-[1280px] mx-auto px-6 py-7 grid grid-cols-5 gap-6">
            {CATEGORY_GROUPS.map((group) => (
              <div key={group.id} className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onSelectCategory(group.id);
                  }}
                  className="font-serif text-xl font-semibold text-[#0D2B1B] hover:text-[#0D4023] transition-colors cursor-pointer text-left block"
                >
                  {group.label}
                </button>
                <p className="text-xs text-[#495E51] leading-snug">{group.shortDesc}</p>
                <ul className="space-y-1.5 pt-2 border-t border-[#DCE5DA]">
                  {group.subs.map((sub) => (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onSelectCategory(group.id);
                        }}
                        className="text-xs text-[#2C4235] hover:text-[#558056] transition-colors cursor-pointer"
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="bg-hero-mist border-t border-[#D6E0D5]">
            <div className="max-w-[1280px] mx-auto px-6 py-3 flex items-center justify-between text-xs gap-4">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenNatureVibes();
                  }}
                  className="font-semibold text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer"
                >
                  Special Category: Nature Vibes (naturevibes.co.in)
                </button>
                <span aria-hidden="true" className="text-[#495E51]">·</span>
                <span className="text-[#2C4235]">
                  কম্বো অফার: যেকোনো ৩টি মাত্র ₹{COMBO_PRICE}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('categories');
                  }}
                  className="font-medium text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer"
                >
                  View All Categories Page
                </button>
                <span aria-hidden="true" className="text-[#495E51]">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenCombo();
                  }}
                  className="font-medium text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer"
                >
                  Open Combo Builder
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop 53-Brands Mega-Menu */}
      {openMenu === 'brands' && (
        <div className="hidden md:block absolute left-0 right-0 top-full bg-white border-b border-[#D6E0D5] shadow-[0_20px_40px_rgba(13,43,27,0.10)]">
          <div className="max-w-[1280px] mx-auto px-6 py-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <p className="text-xs text-[#0D4023] font-semibold">
                  সকল ৫৩টি ব্র্যান্ড ডিরেক্টরি
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('brands');
                  }}
                  className="text-xs font-medium text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer"
                >
                  View Full Brands Page
                </button>
                <a
                  href={NATURE_VIBES_INFO.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#558056] underline underline-offset-4 hover:text-[#0D4023]"
                >
                  Nature Vibes Special
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="relative w-64">
                <Search className="w-3.5 h-3.5 text-[#495E51] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  placeholder="ব্র্যান্ড খুঁজুন..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAFBF9] border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                />
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {filteredBrands.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onSelectBrand(b.name);
                  }}
                  className="text-left px-3 py-2 bg-[#FAFBF9] border border-[#D6E0D5] hover:border-[#0D4023] hover:bg-[#ECF1EB] transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold text-[#0D2B1B] truncate">{b.name}</p>
                  <p className="text-[10.5px] text-[#495E51] truncate">{b.offer}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#D6E0D5] px-6 py-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="p-3 bg-hero-mist border border-[#C8D6C6] rounded-md flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <img
                src={NATURE_VIBES_INFO.logoUrl}
                alt="Nature Vibes logo"
                className="w-10 h-10 rounded-lg object-contain bg-white p-0.5 border border-[#C8D6C6] shrink-0"
              />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#0D4023]">
                  Special Category
                </p>
                <p className="text-sm font-semibold text-[#0D2B1B]">Nature Vibes</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenNatureVibes();
              }}
              className="px-3 py-1.5 bg-[#0D4023] text-white text-xs rounded-md"
            >
              Explore
            </button>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.08em] text-[#495E51] mb-2">Shop Categories</p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSelectCategory(cat.id);
                  }}
                  className="text-left px-3 py-2 text-sm bg-[#FAFBF9] border border-[#D6E0D5] text-[#0D2B1B]"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#D6E0D5]">
            <p className="text-xs uppercase tracking-[0.08em] text-[#495E51] mb-2">
              All Brands (53)
            </p>
            <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
              {BRAND_DIRECTORY.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSelectBrand(b.name);
                  }}
                  className="text-left px-2.5 py-1.5 text-xs text-[#2C4235] border border-[#D6E0D5] truncate"
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#D6E0D5] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('offers');
              }}
              className="px-3.5 py-2 text-xs bg-brand-gradient text-white"
            >
              Offers
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSpecialOffers();
              }}
              className="px-3.5 py-2 text-xs bg-[#0D4023] text-white"
            >
              Special Offer
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenNew();
              }}
              className="px-3.5 py-2 text-xs border border-[#0D4023] text-[#0D4023]"
            >
              New Launches
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCombo();
              }}
              className="px-3.5 py-2 text-xs border border-[#558056] text-[#558056]"
            >
              3 for ₹{COMBO_PRICE}
            </button>
            <PWAInstallButton />
          </div>
        </div>
      )}
    </header>
  );
}
