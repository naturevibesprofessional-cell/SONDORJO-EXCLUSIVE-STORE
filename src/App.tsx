import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Gift, Heart, RotateCcw, Search, ShieldCheck, Truck, User, X } from 'lucide-react';
import { CATEGORIES, COMBO_PRICE, EXCLUSIVE_HOUSES, PRODUCTS } from './data/catalog';
import { StoreProvider, useStore } from './context/StoreContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeaderNav } from './components/HeaderNav';
import { HeroCarousel } from './components/HeroCarousel';
import { ProductCard } from './components/ProductCard';
import { ProductVisual } from './components/ProductVisual';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShadeTryOnModal } from './components/ShadeTryOnModal';
import { ComboBuilderModal } from './components/ComboBuilderModal';
import { CartDrawer } from './components/CartDrawer';
import { AccountDrawer } from './components/AccountDrawer';
import { BrandsDirectorySection } from './components/BrandsDirectorySection';
import { NatureVibesSpotlight } from './components/NatureVibesSpotlight';
import { OfflineIndicator } from './components/PWAInstallButton';
import {
  BrandFestiveGrid4Col,
  BrandWideBanners2Col,
  CuratedBentoStores,
  HorizontalProductShelf,
  SlimOfferStrip,
  SpecialOfferProBanner,
  useShelfCollections,
} from './components/PurplleSections';
import {
  BrandsPage,
  CategoriesPage,
  NatureVibesPage,
  NewLaunchesPage,
  OffersPage,
  SpecialOffersPage,
  type PageId,
} from './components/pages/ShopPages';
import {
  AboutPage,
  ContactPage,
  PolicyPage,
  ShippingReturnsPage,
} from './components/pages/InfoPages';
import type { CategoryId, OfferFilter, Product, SortOption } from './types/store';

const VALID_PAGES: PageId[] = [
  'home',
  'categories',
  'brands',
  'nature-vibes',
  'offers',
  'special-offers',
  'new-launches',
  'about',
  'contact',
  'shipping-returns',
  'privacy',
  'terms',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

const DEAL_CARDS: {
  id: string;
  label: string;
  sublabel: string;
  action: 'under399' | 'under499' | 'combo' | 'discount' | 'exclusive';
}[] = [
  { id: 'under399', label: '₹399-এর নিচে', sublabel: 'বাজেট ফ্রেন্ডলি ডেইলি এসেনশিয়ালস', action: 'under399' },
  { id: 'under499', label: '₹499 স্টোর', sublabel: 'সবচেয়ে জনপ্রিয় বিউটি পিকস', action: 'under499' },
  { id: 'combo', label: '৩টি মাত্র ₹999', sublabel: 'মিক্স অ্যান্ড ম্যাচ ভ্যালু কম্বো', action: 'combo' },
  { id: 'discount', label: '৩০% পর্যন্ত ছাড়', sublabel: 'সেরা সেভিংস ও মৌসুমি ডিল', action: 'discount' },
  { id: 'exclusive', label: 'এক্সক্লুসিভ ড্রপ', sublabel: 'শুধুমাত্র SONDORJO স্টোরে', action: 'exclusive' },
];

function Storefront() {
  const { cartCount, wishlistIds, user, toastMessage, showToast } = useStore();
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    const onHash = () => setCurrentPage(getInitialPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetHash = page === 'home' ? '#top' : `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const [promoVisible, setPromoVisible] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [offerFilter, setOfferFilter] = useState<OfferFilter>('all');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [tryOnSeedProduct, setTryOnSeedProduct] = useState<Product | null>(null);
  const [comboOpen, setComboOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<'wishlist' | 'orders' | 'profile'>('wishlist');

  const catalogSectionRef = useRef<HTMLElement>(null);

  const bestsellers = useMemo(() => PRODUCTS.filter((p) => p.isBestseller).slice(0, 4), []);
  const newLaunches = useMemo(() => PRODUCTS.filter((p) => p.isNew).slice(0, 3), []);
  const comboPreview = useMemo(() => PRODUCTS.filter((p) => p.isComboEligible).slice(0, 3), []);
  const { bestsellers: shelfBestsellers, skincare: shelfSkincare } = useShelfCollections();

  const scrollToCatalog = (opts?: {
    category?: CategoryId;
    brand?: string;
    filter?: OfferFilter;
    sort?: SortOption;
    maxPrice?: number | null;
  }) => {
    if (opts?.category !== undefined) setSelectedCategory(opts.category);
    if (opts?.brand !== undefined) setSelectedBrand(opts.brand);
    if (opts?.filter !== undefined) setOfferFilter(opts.filter);
    if (opts?.sort !== undefined) setSortBy(opts.sort);
    if (opts?.maxPrice !== undefined) setMaxPriceFilter(opts.maxPrice);
    if (currentPage !== 'home') {
      setCurrentPage('home');
      if (typeof window !== 'undefined') {
        window.history.pushState(null, '', '#top');
      }
      setTimeout(() => {
        catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setOfferFilter('all');
    setMaxPriceFilter(null);
    setSortBy('featured');
    setSearchQuery('');
    setVisibleCount(24);
  };

  const handleDealClick = (action: (typeof DEAL_CARDS)[number]['action']) => {
    if (action === 'combo') {
      setComboOpen(true);
      return;
    }
    if (action === 'under399') {
      scrollToCatalog({ category: 'all', brand: 'all', filter: 'all', maxPrice: 399, sort: 'price_asc' });
      return;
    }
    if (action === 'under499') {
      scrollToCatalog({ category: 'all', brand: 'all', filter: 'under499', maxPrice: null, sort: 'featured' });
      return;
    }
    if (action === 'discount') {
      scrollToCatalog({ category: 'all', brand: 'all', filter: 'all', maxPrice: null, sort: 'discount' });
      return;
    }
    scrollToCatalog({ category: 'all', brand: 'all', filter: 'exclusive', maxPrice: null, sort: 'featured' });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (maxPriceFilter !== null && p.price > maxPriceFilter) return false;
      if (offerFilter === 'exclusive' && !p.isExclusive) return false;
      if (offerFilter === 'bestseller' && !p.isBestseller) return false;
      if (offerFilter === 'new' && !p.isNew) return false;
      if (offerFilter === 'under499' && p.price > 499) return false;
      if (offerFilter === 'combo' && !p.isComboEligible) return false;
      if (q) {
        const hay = `${p.brand} ${p.title} ${p.category} ${p.subCategory} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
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
        return [...list].sort(
          (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
        );
      default:
        return list;
    }
  }, [maxPriceFilter, offerFilter, searchQuery, selectedBrand, selectedCategory, sortBy]);

  useEffect(() => {
    setVisibleCount(24);
  }, [maxPriceFilter, offerFilter, searchQuery, selectedBrand, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#0D2B1B]">
      <OfflineIndicator />
      {/* 1. Slim Dismissible Green-Blue Gradient Announcement Strip */}
      {promoVisible && (
        <div className="bg-brand-gradient text-white h-9 px-4 flex items-center justify-center relative text-xs tracking-[0.01em]">
          <p className="truncate pr-6">
            ₹499-এর ওপর ফ্রি এক্সপ্রেস ডেলিভারি · ১৫% ছাড়ে কোড ব্যবহার করুন <strong>SONDORJO15</strong> · ₹999 কম্বো অফার চলছে
          </p>
          <button
            type="button"
            onClick={() => setPromoVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-white/85 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 2. Sticky Header — Nature Vibes FIRST, Special Offer replaces Elite */}
      <HeaderNav
        currentPage={currentPage}
        cartCount={cartCount}
        selectedCategory={selectedCategory}
        onResetHome={() => {
          resetAllFilters();
          navigateTo('home');
        }}
        onNavigate={navigateTo}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          navigateTo('categories');
        }}
        onSelectBrand={(brand) =>
          scrollToCatalog({ category: 'all', brand, filter: 'all', maxPrice: null })
        }
        onOpenNatureVibes={() => navigateTo('nature-vibes')}
        onOpenNew={() => navigateTo('new-launches')}
        onOpenCombo={() => setComboOpen(true)}
        onOpenSpecialOffers={() => navigateTo('special-offers')}
        onOpenBag={() => setCartOpen(true)}
      />

      <main id="top" className="flex-1">
        {currentPage === 'categories' && (
          <CategoriesPage
            initialCategory={selectedCategory}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onOpenDetail={(p) => setActiveProduct(p)}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'brands' && (
          <BrandsPage
            onSelectBrand={(brandName) =>
              scrollToCatalog({ category: 'all', brand: brandName, filter: 'all', maxPrice: null })
            }
            onJumpToNatureVibes={() => navigateTo('nature-vibes')}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'nature-vibes' && (
          <NatureVibesPage
            onOpenDetail={(p) => setActiveProduct(p)}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'offers' && (
          <OffersPage
            onOpenCombo={() => setComboOpen(true)}
            onOpenDetail={(p) => setActiveProduct(p)}
            onOpenSpecialOffers={() => navigateTo('special-offers')}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'special-offers' && (
          <SpecialOffersPage
            onOpenDetail={(p) => setActiveProduct(p)}
            onOpenCombo={() => setComboOpen(true)}
            onOpenNatureVibes={() => navigateTo('nature-vibes')}
            onOpenAccount={() => {
              setAccountTab('profile');
              setAccountOpen(true);
            }}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'new-launches' && (
          <NewLaunchesPage
            onOpenDetail={(p) => setActiveProduct(p)}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onOpenNatureVibes={() => navigateTo('nature-vibes')}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage onGoHome={() => navigateTo('home')} />
        )}

        {currentPage === 'shipping-returns' && (
          <ShippingReturnsPage
            onOpenOrders={() => {
              setAccountTab('orders');
              setAccountOpen(true);
            }}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {(currentPage === 'privacy' || currentPage === 'terms') && (
          <PolicyPage type={currentPage} onGoHome={() => navigateTo('home')} />
        )}

        {currentPage === 'home' && (
          <>
        {/* 3. Quick Discovery & Search Utility Bar */}
        <section className="max-w-[1280px] mx-auto px-6 pt-5 pb-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#495E51] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') scrollToCatalog();
                }}
                placeholder="লিপস্টিক, ভিটামিন সি সিরাম, পারফিউম বা পছন্দের ব্র্যান্ড খুঁজুন..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setTryOnSeedProduct(PRODUCTS[0]);
                  setTryOnOpen(true);
                }}
                className="px-3.5 py-2 bg-white border border-[#D6E0D5] text-xs font-medium text-[#0D4023] hover:border-[#0D4023] cursor-pointer whitespace-nowrap"
              >
                Shade Try-On
              </button>
              <button
                type="button"
                onClick={() => setComboOpen(true)}
                className="px-3.5 py-2 bg-white border border-[#D6E0D5] text-xs font-medium text-[#558056] hover:border-[#558056] cursor-pointer whitespace-nowrap"
              >
                3 for ₹{COMBO_PRICE}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAccountTab('wishlist');
                  setAccountOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D6E0D5] text-xs font-medium text-[#0D2B1B] hover:border-[#558056] cursor-pointer whitespace-nowrap"
              >
                <Heart className="w-3.5 h-3.5 text-[#558056]" />
                <span className="tabular-nums">Wishlist ({wishlistIds.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAccountTab(user ? 'orders' : 'profile');
                  setAccountOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D6E0D5] text-xs font-medium text-[#0D2B1B] hover:border-[#0D4023] cursor-pointer whitespace-nowrap"
              >
                <User className="w-3.5 h-3.5 text-[#0D4023]" />
                <span>{user ? 'Orders' : 'Sign In'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4. Promotional Hero Carousel */}
        <section className="max-w-[1280px] mx-auto px-6 py-4 md:py-6">
          <HeroCarousel
            onShopAll={() => scrollToCatalog({ category: 'all', brand: 'all', filter: 'all', maxPrice: null })}
            onOpenSkincare={() => scrollToCatalog({ category: 'skincare', brand: 'all', filter: 'all', maxPrice: null })}
            onOpenCombo={() => setComboOpen(true)}
            onOpenTryOn={() => {
              setTryOnSeedProduct(PRODUCTS[0]);
              setTryOnOpen(true);
            }}
          />
        </section>

        {/* Screenshot 1: Slim Offer Slider + 4x3 Dark Festive Brand Grid */}
        <SlimOfferStrip
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            navigateTo('categories');
          }}
          onOpenNatureVibes={() => navigateTo('nature-vibes')}
          onOpenCombo={() => setComboOpen(true)}
        />
        <BrandFestiveGrid4Col
          onSelectBrand={(brandName) =>
            scrollToCatalog({ category: 'all', brand: brandName, filter: 'all', maxPrice: null })
          }
          onOpenNatureVibes={() => navigateTo('nature-vibes')}
        />

        {/* Screenshot 2: THE BEST SELLERS + Special Offer Pro Free Gift + SKIN CARE FOR YOU */}
        <HorizontalProductShelf
          title="The Best Sellers"
          products={shelfBestsellers}
          onOpenDetail={(p) => setActiveProduct(p)}
          onViewAll={() => scrollToCatalog({ category: 'all', brand: 'all', filter: 'bestseller', maxPrice: null })}
        />
        <SpecialOfferProBanner
          onOpenSpecialOffers={() => navigateTo('special-offers')}
          onOpenNatureVibes={() => navigateTo('nature-vibes')}
        />
        <HorizontalProductShelf
          title="Skin Care For You"
          subtitle="Sponsored · বাছাইকৃত স্কিনকেয়ার"
          sponsored
          products={shelfSkincare}
          onOpenDetail={(p) => setActiveProduct(p)}
          onViewAll={() => {
            setSelectedCategory('skincare');
            navigateTo('categories');
          }}
        />

        {/* Screenshot 3: 2-Column Wide Brand Offer Banners */}
        <BrandWideBanners2Col
          onSelectBrand={(brandName) =>
            scrollToCatalog({ category: 'all', brand: brandName, filter: 'all', maxPrice: null })
          }
          onOpenCombo={() => setComboOpen(true)}
          onOpenNatureVibes={() => navigateTo('nature-vibes')}
        />

        {/* Screenshot 4: Asymmetric Curated Bento Stores */}
        <CuratedBentoStores
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            navigateTo('categories');
          }}
          onOpenCombo={() => setComboOpen(true)}
          onOpenNatureVibes={() => navigateTo('nature-vibes')}
          onOpenOffers={() => navigateTo('offers')}
        />

        {/* 5. Quick Category Discovery Grid */}
        <section className="max-w-[1280px] mx-auto px-6 py-8 md:py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs text-[#495E51] mb-1">বিভাগসমূহ</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
                Shop by Category
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToCatalog({ category: 'all', brand: 'all', filter: 'all', maxPrice: null })}
              className="text-sm font-medium text-[#558056] underline underline-offset-4 hover:text-[#0D4023] cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              সব ক্যাটাগরি দেখুন
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCatalog({ category: cat.id, brand: 'all', filter: 'all', maxPrice: null })}
                className="group text-left bg-white border border-[#D6E0D5] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#558056] cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-[#ECF1EB] overflow-hidden">
                  <img
                    src={cat.imageUrl}
                    alt={`${cat.label} beauty essentials`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-3.5 flex-1 flex flex-col">
                  <p className="font-sans text-sm font-semibold text-[#0D2B1B] group-hover:text-[#0D4023] transition-colors">
                    {cat.label}
                  </p>
                  <p className="text-xs text-[#495E51] mt-1 leading-snug line-clamp-2">
                    {cat.shortDesc}
                  </p>
                  <p className="text-[11px] text-[#558056] mt-auto pt-2">{cat.countLabel}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 6. Purplle-style Deals & Price Zone Strip */}
        <section id="offers-deals" className="max-w-[1280px] mx-auto px-6 py-6 scroll-mt-20">
          <div className="mb-5">
            <p className="text-xs text-[#0D4023] font-medium mb-1">সেরা অফার ও বাজেট জোন</p>
            <h2 className="font-serif text-3xl font-semibold text-[#0D2B1B]">
              Deals You Will Love
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {DEAL_CARDS.map((deal) => (
              <button
                key={deal.id}
                type="button"
                onClick={() => handleDealClick(deal.action)}
                className="text-left p-5 bg-brand-gradient bg-brand-gradient-hover text-white transition-transform hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between min-h-[116px]"
              >
                <p className="font-serif text-2xl font-semibold leading-tight">{deal.label}</p>
                <p className="text-xs text-white/90 mt-2 leading-snug">{deal.sublabel}</p>
              </button>
            ))}
          </div>
        </section>

        {/* 6.5. Special Category Spotlight: Nature Vibes */}
        <NatureVibesSpotlight
          onOpenDetail={(p) => setActiveProduct(p)}
          onViewAll={() => navigateTo('nature-vibes')}
        />

        {/* 7. Bestsellers Shelf */}
        <section className="max-w-[1280px] mx-auto px-6 py-8 md:py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs text-[#495E51] mb-1">সবচেয়ে বেশি বিক্রিত</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
                Customer Bestsellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToCatalog({ category: 'all', brand: 'all', filter: 'bestseller', maxPrice: null })}
              className="text-sm font-medium text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              সব বেস্টসেলার দেখুন
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetail={(p) => setActiveProduct(p)}
              />
            ))}
          </div>
        </section>

        {/* 8. All 53 Brands Directory + Pinned Nature Vibes Special Category */}
        <BrandsDirectorySection
          onSelectBrand={(brandName) =>
            scrollToCatalog({ category: 'all', brand: brandName, filter: 'all', maxPrice: null })
          }
          onJumpToNatureVibes={() => {
            const el = document.getElementById('nature-vibes-special');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        {/* 9. Value Combo Split Banner */}
        <section className="max-w-[1280px] mx-auto px-6 py-8">
          <div className="bg-hero-mist border border-[#D6E0D5] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-10">
              <p className="text-xs text-[#0D4023] font-medium mb-2">কম্বো ভ্যালু প্যাক</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B] leading-tight">
                Build your Any 3 for ₹{COMBO_PRICE} box.
              </h2>
              <p className="text-sm text-[#2C4235] leading-relaxed mt-3 max-w-lg">
                লিপস্টিক, সানস্ক্রিন, রোজমেরি হেয়ার অয়েল বা বডি মিস্ট থেকে নিজের পছন্দমতো ৩টি পণ্য বেছে নিন মাত্র ₹999-এ — প্রতিটি কম্বোতে থাকছে ফ্রি এক্সপ্রেস ডেলিভারি।
              </p>
              <button
                type="button"
                onClick={() => setComboOpen(true)}
                className="mt-6 px-6 py-3 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium cursor-pointer whitespace-nowrap"
              >
                Build Combo Now
              </button>
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 grid grid-cols-3 gap-3">
              {comboPreview.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setComboOpen(true)}
                  className="bg-white border border-[#D6E0D5] hover:border-[#558056] transition-colors overflow-hidden text-left cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full">
                    <ProductVisual product={item} />
                  </div>
                  <p className="p-2.5 text-xs font-medium text-[#0D2B1B] truncate">{item.title}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Full Interactive Catalog Explorer */}
        <section
          ref={catalogSectionRef}
          className="max-w-[1280px] mx-auto px-6 py-8 md:py-10 scroll-mt-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#D6E0D5]">
            <div>
              <p className="text-xs text-[#495E51] mb-1">
                {selectedBrand !== 'all'
                  ? `${selectedBrand} কালেকশন`
                  : selectedCategory !== 'all'
                  ? `${CATEGORIES.find((c) => c.id === selectedCategory)?.label || ''} কালেকশন`
                  : maxPriceFilter !== null
                  ? `₹${maxPriceFilter}-এর নিচের প্রোডাক্ট`
                  : 'সম্পূর্ণ কালেকশন'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
                Explore All Products
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start lg:self-auto">
              <span className="text-xs text-[#495E51] tabular-nums whitespace-nowrap">
                {filteredProducts.length}টি প্রোডাক্ট
              </span>
              <select
                aria-label="Sort products"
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
          </div>

          <div className="py-5 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'All Essentials' },
                { id: 'exclusive', label: 'Exclusive' },
                { id: 'bestseller', label: 'Bestsellers' },
                { id: 'new', label: 'New Launches' },
                { id: 'under499', label: 'Under ₹499' },
                { id: 'combo', label: 'Combo Eligible' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setOfferFilter(f.id)}
                className={`px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  offerFilter === f.id
                    ? 'bg-brand-gradient border-transparent text-white'
                    : 'bg-white border-[#D6E0D5] text-[#495E51] hover:border-[#0D4023] hover:text-[#0D2B1B]'
                }`}
              >
                {f.label}
              </button>
            ))}

            {(selectedCategory !== 'all' ||
              selectedBrand !== 'all' ||
              maxPriceFilter !== null ||
              offerFilter !== 'all' ||
              searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="ml-2 text-xs text-[#558056] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                ফিল্টার রিসেট করুন
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#D6E0D5] p-12 text-center">
              <p className="font-serif text-2xl text-[#0D2B1B] mb-2">
                {selectedBrand !== 'all' ? `${selectedBrand} — ছবি আপলোড বাকি` : 'কোনো মিল পাওয়া যায়নি'}
              </p>
              <p className="text-sm text-[#495E51] mb-5 max-w-md mx-auto">
                {selectedBrand !== 'all'
                  ? `${selectedBrand}-এর সঠিক প্রোডাক্ট ছবি ও দাম শীঘ্রই যুক্ত হচ্ছে। অন্য ৫১টি ব্র্যান্ড দেখতে ফিল্টার রিসেট করুন।`
                  : 'সব প্রোডাক্ট দেখতে সার্চ বা ফিল্টার রিসেট করুন।'}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-5 py-2.5 bg-brand-gradient bg-brand-gradient-hover text-white text-xs font-medium cursor-pointer"
              >
                {selectedBrand !== 'all' ? 'সব প্রোডাক্ট দেখুন' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                {filteredProducts.slice(0, visibleCount).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenDetail={(p) => setActiveProduct(p)}
                  />
                ))}
              </div>
              {visibleCount < filteredProducts.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((n) => n + 24)}
                    className="px-7 py-3 bg-white border border-[#0D4023] text-[#0D4023] hover:bg-[#0D4023] hover:text-white text-sm font-medium rounded-md transition-colors cursor-pointer"
                  >
                    আরও প্রোডাক্ট দেখুন ({filteredProducts.length - visibleCount}টি বাকি)
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* 11. Virtual Shade Try-On Studio Spotlight */}
        <section className="max-w-[1280px] mx-auto px-6 py-8">
          <div className="bg-brand-gradient text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.12em] text-white/85 mb-2">
                Virtual Shade Studio
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                Match lipsticks and blushes to your undertone before you buy.
              </h2>
              <p className="text-sm text-white/90 leading-relaxed mt-3">
                ফেয়ার থেকে ডিপ — যেকোনো স্কিনটোনে ম্যাট, স্যাটিন ও গ্লস ফিনিশ কেমন দেখাবে তা এখনই দেখে নিন আমাদের ইন্টারঅ্যাক্টিভ শেড স্টুডিওতে।
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setTryOnSeedProduct(PRODUCTS[0]);
                setTryOnOpen(true);
              }}
              className="px-7 py-3 bg-white text-[#0D4023] text-sm font-semibold hover:bg-[#E6EFE4] transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              Launch Shade Try-On
            </button>
          </div>
        </section>

        {/* 12. New Launches Shelf */}
        <section id="new-launches" className="max-w-[1280px] mx-auto px-6 py-8 md:py-10 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs text-[#495E51] mb-1">নতুন এসেছে</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
                New Launches
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToCatalog({ category: 'all', brand: 'all', filter: 'new', maxPrice: null })}
              className="text-sm font-medium text-[#558056] underline underline-offset-4 hover:text-[#0D4023] cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              নতুন সব কালেকশন দেখুন
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newLaunches.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetail={(p) => setActiveProduct(p)}
              />
            ))}
          </div>
        </section>

        {/* 13. House of Sondorjo + 4-Column Trust Promises */}
        <section className="bg-hero-mist border-t border-[#D6E0D5] mt-8">
          <div className="max-w-[1280px] mx-auto px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10 border-b border-[#C8D6C6]">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#0D4023] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#0D2B1B]">১০০% আসল পণ্য</p>
                  <p className="text-xs text-[#495E51] mt-1 leading-relaxed">
                    সরাসরি অনুমোদিত ব্র্যান্ড ও ল্যাব থেকে সংগৃহীত।
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#558056] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#0D2B1B]">ফ্রি এক্সপ্রেস ডেলিভারি</p>
                  <p className="text-xs text-[#495E51] mt-1 leading-relaxed">
                    ₹499-এর ওপর প্রতিটি অর্ডারে দ্রুত ডেলিভারি।
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-5 h-5 text-[#0D4023] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#0D2B1B]">৭ দিনের সহজ রিটার্ন</p>
                  <p className="text-xs text-[#495E51] mt-1 leading-relaxed">
                    পছন্দ না হলে বা ক্ষতিগ্রস্ত হলে ঝামেলামুক্ত রিটার্ন।
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Gift className="w-5 h-5 text-[#558056] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#0D2B1B]">ক্যাশ অন ডেলিভারি</p>
                  <p className="text-xs text-[#495E51] mt-1 leading-relaxed">
                    পণ্য হাতে পেয়ে নিশ্চিন্তে পেমেন্ট করার সুবিধা।
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <p className="text-xs text-[#0D4023] font-medium mb-1">House of Sondorjo</p>
                <h2 className="font-serif text-3xl font-semibold text-[#0D2B1B] leading-tight">
                  Our signature beauty houses.
                </h2>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {EXCLUSIVE_HOUSES.map((house, idx) => (
                  <div key={house.name} className="pt-3 border-t border-[#C8D6C6]">
                    <p className="text-xs text-[#558056] font-medium tabular-nums">0{idx + 1}.</p>
                    <h3 className="font-serif text-xl font-semibold text-[#0D2B1B] mt-0.5">
                      {house.name}
                    </h3>
                    <p className="text-xs text-[#2C4235] leading-relaxed mt-1">{house.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      {/* 14. Organic Curved Wave + Deep Forest Green Footer (#0D4023) */}
      <div className="bg-[#F5F8F4] leading-none overflow-hidden -mb-px">
        <svg viewBox="0 0 1440 72" fill="none" className="w-full h-12 sm:h-16 block" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 36 C240 0, 480 68, 720 34 C960 0, 1200 66, 1440 28 L1440 72 L0 72 Z"
            fill="#0D4023"
          />
        </svg>
      </div>
      <footer className="bg-[#0D4023] text-[#FAFBF9]">
        <div className="max-w-[1280px] mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-sm">
          <div className="lg:col-span-1">
            <p className="font-serif text-xl font-bold tracking-[0.06em] text-white mb-2">
              SONDORJO EXCLUSIVE STORE
            </p>
            <p className="text-xs text-[#CBE0CD] leading-relaxed">
              SONDORJO EXCLUSIVE STORE — মেকআপ, স্কিনকেয়ার, হেয়ারকেয়ার, পারফিউম এবং পুরুষদের গ্রুমিং-এর বিশ্বস্ত ঠিকানা।
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#CBE0CD] mb-3">Shop</p>
            <ul className="space-y-2 text-[#E9F2EA]">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => scrollToCatalog({ category: cat.id, brand: 'all', filter: 'all', maxPrice: null })}
                    className="hover:text-white cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#CBE0CD] mb-3">Pages & Help</p>
            <ul className="space-y-2 text-[#E9F2EA]">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('nature-vibes')}
                  className="hover:text-white cursor-pointer"
                >
                  Nature Vibes Special
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('brands')}
                  className="hover:text-white cursor-pointer"
                >
                  All 53 Brands
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('special-offers')}
                  className="hover:text-white cursor-pointer"
                >
                  Special Offer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="hover:text-white cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white cursor-pointer"
                >
                  Contact & FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('shipping-returns')}
                  className="hover:text-white cursor-pointer"
                >
                  Shipping & Returns
                </button>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#CBE0CD] mb-3">অফার ও কোড</p>
            <p className="text-xs text-[#CBE0CD] leading-relaxed">
              <strong className="text-white">SONDORJO15</strong> (১৫% ছাড়),{' '}
              <strong className="text-white">WELCOME100</strong> (₹100 ছাড়), এবং{' '}
              <strong className="text-white">SPECIAL20</strong> (২০% স্পেশাল ছাড়)। ক্যাশ অন ডেলিভারি সুবিধা রয়েছে।
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-[#CBE0CD] mb-3">নিউজলেটার</p>
            <p className="text-xs text-[#CBE0CD] leading-relaxed mb-3">
              নতুন কালেকশন ও প্রথম অর্ডারে বিশেষ ছাড় পেতে যুক্ত হোন।
            </p>
            <form
              onSubmit={(e: FormEvent) => {
                e.preventDefault();
                if (!newsletterEmail.trim()) return;
                showToast('ধন্যবাদ! আপনি SONDORJO আপডেটে যুক্ত হয়েছেন।');
                setNewsletterEmail('');
              }}
              className="flex"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="আপনার ইমেইল"
                className="flex-1 min-w-0 px-3 py-2 text-xs bg-white text-[#0D2B1B] placeholder:text-[#6B7E72] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="px-3 bg-[#558056] hover:bg-[#466B47] text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#CBE0CD]">
            <p>© {new Date().getFullYear()} SONDORJO EXCLUSIVE STORE. সর্বস্বত্ব সংরক্ষিত।</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => navigateTo('terms')}
                className="hover:text-white cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      {activeProduct && (
        <ProductDetailModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onOpenTryOn={(prod) => {
            setActiveProduct(null);
            setTryOnSeedProduct(prod);
            setTryOnOpen(true);
          }}
        />
      )}

      {tryOnOpen && (
        <ShadeTryOnModal
          initialProduct={tryOnSeedProduct}
          onClose={() => setTryOnOpen(false)}
        />
      )}

      {comboOpen && <ComboBuilderModal onClose={() => setComboOpen(false)} />}

      {cartOpen && (
        <CartDrawer
          onClose={() => setCartOpen(false)}
          onOpenOrders={() => {
            setAccountTab('orders');
            setAccountOpen(true);
          }}
        />
      )}

      {accountOpen && (
        <AccountDrawer
          initialTab={accountTab}
          onClose={() => setAccountOpen(false)}
          onSelectProduct={(p) => setActiveProduct(p)}
        />
      )}

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-brand-gradient text-white px-5 py-2.5 text-xs font-medium shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <Storefront />
      </StoreProvider>
    </ErrorBoundary>
  );
}
