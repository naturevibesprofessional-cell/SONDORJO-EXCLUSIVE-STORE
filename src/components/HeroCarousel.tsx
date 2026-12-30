import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, Leaf, RefreshCw } from 'lucide-react';
import { COMBO_PRICE, HERO_IMAGE } from '../data/catalog';

interface HeroSlide {
  id: string;
  titleLine1: string;
  titleLine2: string;
  kicker: string;
  description: string;
  ctaLabel: string;
  secondaryLabel: string;
  imageUrl: string;
  onPrimary: () => void;
  onSecondary: () => void;
}

interface HeroCarouselProps {
  onShopAll: () => void;
  onOpenSkincare: () => void;
  onOpenCombo: () => void;
  onOpenTryOn: () => void;
}

export function HeroCarousel({
  onShopAll,
  onOpenSkincare,
  onOpenCombo,
  onOpenTryOn,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides: HeroSlide[] = [
    {
      id: 'editorial',
      titleLine1: 'Pure Beauty.',
      titleLine2: 'Timeless Glow.',
      kicker: 'SONDORJO EXCLUSIVE STORE',
      description:
        'ভেলভেট লিপস্টিক, ডার্মাটোলজিস্ট-পরীক্ষিত সিরাম, প্রাকৃতিক হেয়ার অয়েল এবং আভিজাত্যপূর্ণ সুগন্ধির এক্সক্লুসিভ সংগ্রহ — ১০০% আসল পণ্য।',
      ctaLabel: 'SHOP NOW',
      secondaryLabel: 'EXPLORE SHADES',
      imageUrl: HERO_IMAGE,
      onPrimary: onShopAll,
      onSecondary: onOpenTryOn,
    },
    {
      id: 'skincare',
      titleLine1: 'Calm Skin.',
      titleLine2: 'Radiant Barrier.',
      kicker: 'CLINICAL GLOW EDIT',
      description:
        '১৫% ভিটামিন সি, ১০% নিয়াসিনামাইড ও সিরামাইড ময়েশ্চারাইজার দিয়ে আপনার প্রতিদিনের ত্বকের উজ্জ্বলতা ও সুরক্ষা নিশ্চিত করুন।',
      ctaLabel: 'SHOP SKINCARE',
      secondaryLabel: 'BESTSELLERS',
      imageUrl: '/src/assets/images/category_skincare_serum_1798528067792.jpg',
      onPrimary: onOpenSkincare,
      onSecondary: onShopAll,
    },
    {
      id: 'combo',
      titleLine1: 'Pick Any Three.',
      titleLine2: `Just ₹${COMBO_PRICE}.`,
      kicker: 'VALUE COMBO FESTIVAL',
      description:
        'মেকআপ, স্কিনকেয়ার, হেয়ারকেয়ার ও বডি মিস্ট থেকে আপনার পছন্দের যেকোনো ৩টি প্রোডাক্ট বেছে নিন বিশেষ কম্বো মূল্যে।',
      ctaLabel: 'BUILD COMBO',
      secondaryLabel: 'VIEW DEALS',
      imageUrl: '/src/assets/images/category_makeup_collection_1798528072667.jpg',
      onPrimary: onOpenCombo,
      onSecondary: onShopAll,
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex];

  return (
    <div className="relative bg-hero-mist border border-[#D6E0D5] rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
          <h1 className="font-serif text-[clamp(2.8rem,4.8vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.015em]">
            <span className="block text-[#0D4023]">{current.titleLine1}</span>
            <span className="block text-[#558056]">{current.titleLine2}</span>
          </h1>

          <div className="w-10 h-[1.5px] bg-[#0D4023] my-5" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D4023] mb-2">
            {current.kicker}
          </p>
          <p className="text-[15px] text-[#2C4235] leading-relaxed max-w-[44ch]">
            {current.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={current.onPrimary}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0D4023] hover:bg-[#082B17] text-white text-xs font-semibold tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap"
            >
              {current.ctaLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={current.onSecondary}
              className="px-6 py-3 rounded-md border border-[#0D4023]/60 text-[#0D4023] hover:bg-[#0D4023]/5 text-xs font-semibold tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap"
            >
              {current.secondaryLabel}
            </button>
          </div>

          {/* 3-item subtle botanical promise row matching reference */}
          <div className="mt-9 pt-5 border-t border-[#C8D6C6]/80 flex flex-wrap items-center gap-6 text-[11.5px] text-[#2C4235]">
            <span className="inline-flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#0D4023]" />
              ১০০% আসল পণ্য
            </span>
            <span className="inline-flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-[#0D4023]" />
              ৭ দিনে সহজ রিটার্ন
            </span>
            <span className="inline-flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#0D4023]" />
              ত্বকের জন্য নিরাপদ
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#ECF1EB] min-h-[290px] sm:min-h-[380px] lg:min-h-[500px] relative overflow-hidden">
          <img
            src={current.imageUrl}
            alt={`${current.titleLine1} ${current.titleLine2}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-opacity duration-300"
          />

          <button
            type="button"
            aria-label="Previous campaign slide"
            onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 border border-[#D6E0D5] text-[#0D4023] hover:bg-white cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next campaign slide"
            onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 border border-[#D6E0D5] text-[#0D4023] hover:bg-white cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Circular Carousel Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Show slide ${idx + 1}: ${s.kicker}`}
            onClick={() => setActiveIndex(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
              idx === activeIndex ? 'bg-[#0D4023]' : 'bg-white/90 border border-[#0D4023]/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
