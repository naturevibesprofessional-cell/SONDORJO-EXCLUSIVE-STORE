import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  Leaf,
  Percent,
  ShoppingCart,
  Sparkles,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { NATURE_VIBES_IMAGES } from '../data/natureVibesProducts';
import { BRAND_HERO_IMAGES } from '../data/brandCatalogProducts';
import { useStore } from '../context/StoreContext';
import type { CategoryId, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

const IMG_MAKEUP = '/src/assets/images/category_makeup_collection_1798528072667.jpg';
const IMG_SKINCARE = '/src/assets/images/category_skincare_serum_1798528067792.jpg';
const IMG_HAIRCARE = '/src/assets/images/category_haircare_elixir_1798528069764.jpg';
const IMG_FRAGRANCE = '/src/assets/images/category_fragrance_bottle_1798528070860.jpg';
const IMG_MEN = '/src/assets/images/category_mens_grooming_1798528073018.jpg';
const IMG_HERO = '/src/assets/images/hero_sondorjo_editorial_1798528066281.jpg';

/* -------------------------------------------------------
 * 1. Slim Horizontal Promo Strip (Top of Screenshot 1)
 * ----------------------------------------------------- */
const SLIM_SLIDES = [
  {
    id: 'makeup',
    title: 'MINIMUM 25% OFF',
    subtitle: 'মেকআপ এসেনশিয়ালস — লিপস্টিক, কাজল ও ফিক্সার',
    image: IMG_MAKEUP,
    cta: 'makeup' as const,
  },
  {
    id: 'nature-vibes',
    title: 'NATURE VIBES SPECIAL',
    subtitle: '১০০% আয়ুর্বেদিক তুলসী-চন্দন, উবটান ও অ্যালোভেরা কেয়ার',
    image: NATURE_VIBES_IMAGES.aloeGel,
    cta: 'nature-vibes' as const,
  },
  {
    id: 'combo',
    title: 'ANY 3 FOR ₹999',
    subtitle: 'সেরা বিউটি কম্বো — সাথে ফ্রি এক্সপ্রেস ডেলিভারি',
    image: IMG_FRAGRANCE,
    cta: 'combo' as const,
  },
];

export function SlimOfferStrip({
  onSelectCategory,
  onOpenNatureVibes,
  onOpenCombo,
}: {
  onSelectCategory: (cat: CategoryId) => void;
  onOpenNatureVibes: () => void;
  onOpenCombo: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const slide = SLIM_SLIDES[idx];

  const handleAction = () => {
    if (slide.cta === 'nature-vibes') onOpenNatureVibes();
    else if (slide.cta === 'combo') onOpenCombo();
    else onSelectCategory(slide.cta);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 pt-3 pb-2">
      <div className="relative bg-gradient-to-r from-[#E6EFE4] via-[#F2F7F1] to-[#E3EEE2] border border-[#C8D6C6] rounded-lg overflow-hidden h-[88px] sm:h-[104px] flex items-center justify-between px-10 sm:px-14">
        <button
          type="button"
          onClick={() => setIdx((i) => (i - 1 + SLIM_SLIDES.length) % SLIM_SLIDES.length)}
          aria-label="Previous offer banner"
          className="absolute left-2.5 p-1.5 rounded-full bg-white/80 hover:bg-white text-[#0D4023] cursor-pointer shadow-sm"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleAction}
          className="flex-1 flex items-center justify-center gap-6 sm:gap-12 cursor-pointer text-center"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="hidden sm:block w-16 h-16 rounded-md object-cover border border-white shadow-sm"
          />
          <div>
            <p className="font-serif text-xl sm:text-3xl font-bold tracking-[0.04em] text-[#0D4023] leading-none">
              {slide.title}
            </p>
            <p className="text-xs sm:text-sm text-[#495E51] mt-1">{slide.subtitle}</p>
          </div>
          <img
            src={slide.image}
            alt=""
            aria-hidden="true"
            className="hidden md:block w-16 h-16 rounded-md object-cover border border-white shadow-sm opacity-90"
          />
        </button>

        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % SLIM_SLIDES.length)}
          aria-label="Next offer banner"
          className="absolute right-2.5 p-1.5 rounded-full bg-white/80 hover:bg-white text-[#0D4023] cursor-pointer shadow-sm"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex justify-center gap-1.5 mt-2">
        {SLIM_SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Show banner ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`w-1.5 h-1.5 rounded-full transition-colors cursor-pointer ${
              i === idx ? 'bg-[#0D4023]' : 'bg-[#C8D6C6]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------
 * 2. 4-Column Dark Festive Brand Deal Grid (Screenshot 1)
 * ----------------------------------------------------- */
const FESTIVE_4COL_BRANDS = [
  { brand: 'Nature Vibes', offer: 'FREE GIFT ON ₹399+', note: '৩৪+ আসল আয়ুর্বেদিক প্রোডাক্ট', image: NATURE_VIBES_IMAGES.vitCSerum, special: true },
  { brand: 'Lakmé', offer: 'UPTO 45% OFF', note: 'সম্পূর্ণ মেকআপ রেঞ্জে', image: BRAND_HERO_IMAGES['Lakmé'] || IMG_MAKEUP },
  { brand: 'Good Vibes', offer: 'UPTO 40% OFF', note: 'আপনার প্রিয় সিরাম ও টোনারে', image: BRAND_HERO_IMAGES['Good Vibes'] || IMG_SKINCARE },
  { brand: 'Insight Cosmetics', offer: 'UPTO 25% OFF', note: 'হাই-পিগমেন্ট বাজেট মেকআপ', image: BRAND_HERO_IMAGES['Insight Cosmetics'] || IMG_MAKEUP },
  { brand: 'Plum', offer: 'FREE GIFT ON ALL', note: '₹399-এ ২টি ফ্রি গিফট', image: BRAND_HERO_IMAGES['Plum'] || IMG_SKINCARE },
  { brand: 'The Derma Co', offer: 'UPTO 35% OFF', note: 'ডার্মাটোলজিস্ট পিকস', image: BRAND_HERO_IMAGES['The Derma Co'] || IMG_SKINCARE },
  { brand: 'Pilgrim', offer: 'UPTO 50% OFF', note: 'কোরিয়ান ও ফ্রেঞ্চ বিউটি', image: BRAND_HERO_IMAGES['Pilgrim'] || IMG_HAIRCARE },
  { brand: 'Bare Anatomy', offer: 'BUY 2, GET 25% OFF', note: 'কাস্টম হেয়ার কেয়ারে', image: BRAND_HERO_IMAGES['Bare Anatomy'] || IMG_HAIRCARE },
  { brand: 'Minimalist', offer: 'UPTO 30% OFF', note: 'ক্লিনিক্যাল অ্যাক্টিভ সিরাম', image: BRAND_HERO_IMAGES['Minimalist'] || IMG_SKINCARE },
  { brand: 'Sugar Cosmetics', offer: 'UPTO 35% OFF', note: 'দীর্ঘস্থায়ী লিপ ও ফেস মেকআপ', image: BRAND_HERO_IMAGES['Sugar Cosmetics'] || IMG_MAKEUP },
  { brand: 'Lotus Herbals', offer: 'UPTO 40% OFF', note: 'ভেষজ স্কিন ও সানস্ক্রিন', image: BRAND_HERO_IMAGES['Lotus Herbals'] || IMG_SKINCARE },
  { brand: 'Mamaearth', offer: 'UPTO 45% OFF', note: 'টক্সিন-মুক্ত ত্বক ও চুলের যত্ন', image: BRAND_HERO_IMAGES['Mamaearth'] || IMG_HAIRCARE },
];

export function BrandFestiveGrid4Col({
  onSelectBrand,
  onOpenNatureVibes,
}: {
  onSelectBrand: (brand: string) => void;
  onOpenNatureVibes: () => void;
}) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 py-6 md:py-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {FESTIVE_4COL_BRANDS.map((card) => (
          <button
            key={card.brand}
            type="button"
            onClick={() => (card.special ? onOpenNatureVibes() : onSelectBrand(card.brand))}
            className="group relative rounded-xl overflow-hidden text-center flex flex-col justify-between bg-[radial-gradient(circle_at_top,#214E33_0%,#0B1F14_65%,#07140D_100%)] border border-[#D4AF37]/30 hover:border-[#D4AF37]/75 transition-all hover:-translate-y-0.5 cursor-pointer p-3 sm:p-4 min-h-[250px] sm:min-h-[290px]"
          >
            {card.special && (
              <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#D4AF37] text-[#07140D] text-[10px] font-bold uppercase tracking-wide">
                <Leaf className="w-2.5 h-2.5 fill-current" /> Special
              </span>
            )}
            <div className="w-full h-[145px] sm:h-[175px] rounded-lg overflow-hidden bg-white p-2 flex items-center justify-center shadow-inner">
              <img
                src={card.image}
                alt={card.brand}
                loading="lazy"
                className={`w-full h-full rounded transition-transform duration-300 group-hover:scale-105 ${
                  card.special ? 'object-cover' : 'object-contain'
                }`}
              />
            </div>
            <div className="pt-3 pb-1 text-white">
              <p className="text-xs font-medium tracking-[0.06em] uppercase text-[#F3E6C3]">
                {card.brand}
              </p>
              <p className="font-serif text-lg sm:text-xl font-bold leading-tight mt-0.5">
                {card.offer}
              </p>
              <p className="text-[11px] text-[#CBE0CD] mt-0.5 line-clamp-1">{card.note}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------
 * 3. Horizontal Scrolling Product Shelf (Screenshot 2)
 *    Used for "THE BEST SELLERS" and "SKIN CARE FOR YOU"
 * ----------------------------------------------------- */
export function HorizontalProductShelf({
  title,
  subtitle,
  products,
  onOpenDetail,
  onViewAll,
  sponsored = false,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  onOpenDetail: (p: Product) => void;
  onViewAll?: () => void;
  sponsored?: boolean;
}) {
  const { addToBag } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <section className="max-w-[1280px] mx-auto px-6 py-7">
      <div className="text-center mb-5">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-[0.05em] text-[#0D2B1B]">
          {title}
        </h2>
        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0D4023] hover:text-[#558056] cursor-pointer"
          >
            VIEW ALL <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
        {sponsored && (
          <p className="text-[11px] text-[#6B7E72] mt-0.5">{subtitle || 'বিশেষভাবে বাছাইকৃত'}</p>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label={`Scroll ${title} left`}
          onClick={() => scroll(-1)}
          className="hidden md:flex absolute -left-3 top-[38%] z-10 w-8 h-8 rounded-full bg-white border border-[#D6E0D5] shadow items-center justify-center text-[#0D4023] hover:bg-[#ECF1EB] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={scrollRef}
          className="grid grid-flow-col auto-cols-[72%] sm:auto-cols-[44%] md:auto-cols-[24%] lg:auto-cols-[19.2%] gap-4 overflow-x-auto pb-2 snap-x snap-mandatory"
        >
          {products.map((product) => {
            const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
            return (
              <article
                key={product.id}
                className="snap-start bg-white border border-[#E2EAE1] rounded-lg p-3 flex flex-col justify-between hover:border-[#558056] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenDetail(product)}
                  className="text-left cursor-pointer"
                >
                  <div className="aspect-square w-full bg-[#F5F8F4] rounded-md overflow-hidden mb-2.5">
                    <ProductVisual product={product} />
                  </div>
                  <p className="text-xs text-[#0D2B1B] font-medium line-clamp-2 min-h-[34px] leading-snug">
                    {product.brand} {product.title}
                  </p>
                </button>

                <div className="mt-2">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-sm font-bold text-[#0D2B1B] tabular-nums">
                      ₹{product.price}
                    </span>
                    <span className="text-[11px] text-[#7D8F84] line-through tabular-nums">
                      ₹{product.mrp}
                    </span>
                    {discount > 0 && (
                      <span className="text-[11px] font-semibold text-[#0D4023]">
                        {discount}% off
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => addToBag(product)}
                    className="mt-2.5 w-full py-1.5 rounded border border-[#0D4023] text-[#0D4023] text-xs font-semibold hover:bg-[#0D4023] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingCart className="w-3 h-3" />
                    Add to Cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={`Scroll ${title} right`}
          onClick={() => scroll(1)}
          className="hidden md:flex absolute -right-3 top-[38%] z-10 w-8 h-8 rounded-full bg-white border border-[#D6E0D5] shadow items-center justify-center text-[#0D4023] hover:bg-[#ECF1EB] cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

/* -------------------------------------------------------
 * 4. Special Offer Pro Free Gift Banner (Screenshot 2)
 *    Replaces ELITEPro with SONDORJO Special Offer Pro
 * ----------------------------------------------------- */
export function SpecialOfferProBanner({
  onOpenSpecialOffers,
  onOpenNatureVibes,
}: {
  onOpenSpecialOffers: () => void;
  onOpenNatureVibes: () => void;
}) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 py-5">
      <div className="rounded-xl overflow-hidden bg-[linear-gradient(120deg,#081C11_0%,#133A24_52%,#0A2014_100%)] border border-[#D4AF37]/40 text-white">
        <div className="px-6 sm:px-10 py-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <button
            type="button"
            onClick={onOpenNatureVibes}
            className="hidden sm:grid grid-cols-2 gap-2.5 shrink-0 cursor-pointer"
          >
            <img
              src={NATURE_VIBES_IMAGES.aloeGel}
              alt="Nature Vibes Aloe Vera Gel"
              className="w-16 h-20 rounded-md object-cover border border-white/30"
            />
            <img
              src={NATURE_VIBES_IMAGES.papayaChandanSerum}
              alt="Nature Vibes Papaya Chandan Serum"
              className="w-16 h-20 rounded-md object-cover border border-white/30"
            />
          </button>

          <div className="text-center flex-1">
            <p className="inline-flex items-center gap-1.5 text-sm font-bold tracking-[0.14em] text-[#F3E6C3] uppercase">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              SPECIAL OFFER <span className="font-serif italic text-base">Pro</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1 leading-tight">
              YOUR FREE GIFT IS HERE!
            </h2>
            <p className="text-xs sm:text-sm text-[#CBE0CD] mt-1">
              আপনার পছন্দের যেকোনো একটি পণ্য বেছে নিন · কোড ব্যবহার করুন <strong className="text-white">SPECIAL20</strong>
            </p>
            <button
              type="button"
              onClick={onOpenSpecialOffers}
              className="mt-4 px-6 py-2 bg-white text-[#0D4023] text-xs font-bold uppercase tracking-[0.06em] rounded hover:bg-[#F3E6C3] transition-colors cursor-pointer"
            >
              Claim Special Offer &gt;
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenSpecialOffers}
            className="hidden sm:grid grid-cols-2 gap-2.5 shrink-0 cursor-pointer"
          >
            <img
              src={NATURE_VIBES_IMAGES.vitCSerum}
              alt="Nature Vibes Vitamin-C Serum"
              className="w-16 h-20 rounded-md object-cover border border-white/30"
            />
            <img
              src={NATURE_VIBES_IMAGES.tulsiCream}
              alt="Nature Vibes Tulsi Chandan Cream"
              className="w-16 h-20 rounded-md object-cover border border-white/30"
            />
          </button>
        </div>

        <div className="bg-black/30 border-t border-white/10 px-6 py-3 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs text-[#E9F2EA]">
          <span className="inline-flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5 text-[#D4AF37]" /> ফ্রি বার্থডে গিফট
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#D4AF37]" /> ফ্রি এক্সপ্রেস শিপিং
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Percent className="w-3.5 h-3.5 text-[#D4AF37]" /> স্পেশাল এক্সক্লুসিভ ডিসকাউন্ট
          </span>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------
 * 5. 2-Column Wide Brand Offer Banners (Screenshot 3)
 * ----------------------------------------------------- */
const WIDE_2COL_BANNERS = [
  { brand: 'Mars Cosmetics', offer: 'UPTO 30% OFF', note: 'সম্পূর্ণ ব্র্যান্ডের ওপর', image: BRAND_HERO_IMAGES['Mars Cosmetics'] || IMG_MAKEUP },
  { brand: 'RAS Luxury Oils', offer: 'LUXURY ELIXIRS', note: 'ফার্ম-টু-ফেস বোটানিক্যাল সিরাম', image: BRAND_HERO_IMAGES['RAS Luxury Oils'] || IMG_SKINCARE },
  { brand: 'Deconstruct', offer: 'UPTO 35% OFF', note: 'ক্লিনিক্যাল সিরাম ফর্মুলা', image: BRAND_HERO_IMAGES['Deconstruct'] || IMG_SKINCARE },
  { brand: 'Faces Canada', offer: 'UPTO 50% OFF', note: 'ভাইরাল কাজল ও মেকআপ পিকস', image: BRAND_HERO_IMAGES['Faces Canada'] || IMG_MAKEUP },
  { brand: 'Swiss Beauty', offer: 'BUY 2, EXTRA 10% OFF', note: 'বেস্টসেলারে ন্যূনতম ২৫% ছাড়', image: BRAND_HERO_IMAGES['Swiss Beauty'] || IMG_MAKEUP },
  { brand: 'Super Saver Combos', offer: 'UPTO 60% OFF', note: 'পুরো কম্বো রেঞ্জের ওপর', image: IMG_HERO, combo: true },
  { brand: 'Dot & Key', offer: 'UPTO 38% OFF', note: '₹499-এ ফ্রি গিফট সুবিধা', image: BRAND_HERO_IMAGES['Dot & Key'] || IMG_SKINCARE },
  { brand: 'Aqualogica', offer: 'UPTO 30% OFF', note: 'ডিউই সানস্ক্রিন ও হাইড্রেশন', image: BRAND_HERO_IMAGES['Aqualogica'] || IMG_SKINCARE },
  { brand: 'Bella Vita', offer: 'UPTO 40% OFF', note: 'লাক্সারি পারফিউম গিফট সেট', image: BRAND_HERO_IMAGES['Bella Vita'] || IMG_FRAGRANCE },
  { brand: 'Wild Stone', offer: 'UPTO 35% OFF', note: 'পুরুষদের পারফিউম ও গ্রুমিং', image: BRAND_HERO_IMAGES['Wild Stone'] || IMG_MEN },
  { brand: 'St.Botanica', offer: 'UPTO 42% OFF', note: 'বায়োটিন ও আরগান হেয়ার কেয়ার', image: BRAND_HERO_IMAGES['St.Botanica'] || IMG_HAIRCARE },
  { brand: 'Nature Vibes', offer: 'SPECIAL AYURVEDIC EDIT', note: 'তুলসী-চন্দন, পাপায়া ও উবটান রেঞ্জ', image: NATURE_VIBES_IMAGES.ubtanPack, special: true },
];

export function BrandWideBanners2Col({
  onSelectBrand,
  onOpenCombo,
  onOpenNatureVibes,
}: {
  onSelectBrand: (brand: string) => void;
  onOpenCombo: () => void;
  onOpenNatureVibes: () => void;
}) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 py-6 md:py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WIDE_2COL_BANNERS.map((item) => (
          <button
            key={item.brand}
            type="button"
            onClick={() => {
              if (item.special) onOpenNatureVibes();
              else if (item.combo) onOpenCombo();
              else onSelectBrand(item.brand);
            }}
            className="group relative rounded-xl overflow-hidden bg-[linear-gradient(100deg,#0A1E13_0%,#143923_62%,#254D32_100%)] border border-[#D4AF37]/30 hover:border-[#D4AF37]/80 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center justify-between px-6 py-5 min-h-[140px] text-left"
          >
            <div className="pr-4 z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F3E6C3]">
                {item.brand}
              </p>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight mt-1">
                {item.offer}
              </p>
              <p className="text-xs text-[#CBE0CD] mt-1">{item.note}</p>
            </div>
            <div className="w-28 h-24 sm:w-36 sm:h-28 rounded-lg overflow-hidden shrink-0 border border-white/25 bg-white p-1.5 shadow flex items-center justify-center">
              <img
                src={item.image}
                alt={item.brand}
                loading="lazy"
                className={`w-full h-full rounded transition-transform duration-300 group-hover:scale-105 ${
                  item.special || item.combo ? 'object-cover' : 'object-contain'
                }`}
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------
 * 6. Asymmetric Curated Store Bento Grid (Screenshot 4)
 * ----------------------------------------------------- */
function BentoCard({
  title,
  subtitle,
  image,
  bgClass,
  tall = false,
  onClick,
}: {
  title: string;
  subtitle: string;
  image: string;
  bgClass: string;
  tall?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative rounded-2xl overflow-hidden text-left cursor-pointer border border-[#D6E0D5]/80 transition-transform hover:-translate-y-0.5 ${bgClass} ${
        tall ? 'min-h-[360px] lg:row-span-2' : 'min-h-[175px]'
      }`}
    >
      <img
        src={image}
        alt={title}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
          tall ? 'object-center' : 'object-right'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#F4F8F3]/92 via-[#ECF2EA]/55 to-transparent" />
      <div className="relative z-10 p-5 sm:p-6 flex flex-col h-full justify-between">
        <div className="max-w-[70%]">
          <p className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4023] leading-tight">
            {title}
          </p>
          <p className="text-xs text-[#2C4235] mt-1 font-medium">{subtitle}</p>
        </div>
        <div className="flex justify-end">
          <span className="w-8 h-8 rounded-full bg-white text-[#0D4023] flex items-center justify-center shadow-sm group-hover:bg-[#0D4023] group-hover:text-white transition-colors">
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </button>
  );
}

export function CuratedBentoStores({
  onSelectCategory,
  onOpenCombo,
  onOpenNatureVibes,
  onOpenOffers,
}: {
  onSelectCategory: (cat: CategoryId) => void;
  onOpenCombo: () => void;
  onOpenNatureVibes: () => void;
  onOpenOffers: () => void;
}) {
  return (
    <section className="max-w-[1280px] mx-auto px-6 py-8 md:py-10">
      <div className="mb-6 text-center">
        <p className="text-xs text-[#558056] font-medium mb-1">কিউরেটেড স্পেশাল স্টোর</p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B]">
          Explore Curated Stores
        </h2>
      </div>

      {/* Top Asymmetric Row: Editor's Picks (tall) + Derma Store + Fragrances Store */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <BentoCard
          title="Editor's Picks"
          subtitle="Nature Vibes ও সেরা বিউটি সিলেকশন"
          image={NATURE_VIBES_IMAGES.tulsiCream}
          bgClass="bg-[#E6EFE4]"
          tall
          onClick={onOpenNatureVibes}
        />
        <BentoCard
          title="Derma Store"
          subtitle="ভিটামিন সি ও পাপায়া সিরাম"
          image={NATURE_VIBES_IMAGES.vitCSerum}
          bgClass="bg-[#E7F1F3]"
          onClick={() => onSelectCategory('skincare')}
        />
        <BentoCard
          title="Fragrances Store"
          subtitle="দীর্ঘস্থায়ী পারফিউম ও বডি মিস্ট"
          image={IMG_FRAGRANCE}
          bgClass="bg-[#F2ECEB]"
          onClick={() => onSelectCategory('fragrance')}
        />
      </div>

      {/* Middle 3-Column Row: Combo | Moisture | Hair Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <BentoCard
          title="Combo Store"
          subtitle="যেকোনো ৩টি মাত্র ₹999"
          image={IMG_MAKEUP}
          bgClass="bg-[#F3ECEE]"
          onClick={onOpenCombo}
        />
        <BentoCard
          title="Moisture Store"
          subtitle="অ্যালোভেরা জেল ও গভীর আর্দ্রতা"
          image={NATURE_VIBES_IMAGES.aloeGel}
          bgClass="bg-[#E7F2F4]"
          onClick={() => onSelectCategory('skincare')}
        />
        <BentoCard
          title="Hair Care"
          subtitle="রোজমেরি অয়েল ও মাস্ক"
          image={IMG_HAIRCARE}
          bgClass="bg-[#EEF0EA]"
          onClick={() => onSelectCategory('haircare')}
        />
      </div>

      {/* 2-Column Row: Travel Store | Makeup Removal Zone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <BentoCard
          title="Travel Store"
          subtitle="অ্যাকোয়া সান জেল SPF 50 ও কিটস"
          image={NATURE_VIBES_IMAGES.sunscreenAqua}
          bgClass="bg-[#E8EEF1]"
          onClick={onOpenNatureVibes}
        />
        <BentoCard
          title="Makeup Removal Zone"
          subtitle="তুলসী-চন্দন ক্লিনজার ও ফেসওয়াশ"
          image={NATURE_VIBES_IMAGES.tulsiFaceWash}
          bgClass="bg-[#E5F2EE]"
          onClick={onOpenNatureVibes}
        />
      </div>

      {/* Bottom 2-Column Row: Winter Store | Top 25 Store */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <BentoCard
          title="Winter Store"
          subtitle="নাইট ক্রিম ও গভীর পুষ্টি"
          image={NATURE_VIBES_IMAGES.nightCream}
          bgClass="bg-[#EBF0F4]"
          onClick={onOpenNatureVibes}
        />
        <BentoCard
          title="Top 25 Store"
          subtitle="ডি-ট্যান থেরাপি ও সেরা অফার"
          image={NATURE_VIBES_IMAGES.deTanTherapy}
          bgClass="bg-[#ECF2EA]"
          onClick={onOpenOffers}
        />
      </div>
    </section>
  );
}

/* Helper exports for homepage shelves */
export function useShelfCollections() {
  const realBrandBestsellers = PRODUCTS.filter(
    (p) => p.imageUrl && p.isBestseller && !p.isSpecialPartner && !p.isExclusive
  ).slice(0, 12);
  const nvBestsellers = PRODUCTS.filter((p) => p.imageUrl && p.isSpecialPartner && p.isBestseller).slice(0, 3);
  const bestsellers = [...nvBestsellers, ...realBrandBestsellers].slice(0, 14);
  const skincare = PRODUCTS.filter((p) => p.category === 'skincare' && p.imageUrl && !p.isExclusive).slice(0, 14);
  return { bestsellers, skincare };
}
