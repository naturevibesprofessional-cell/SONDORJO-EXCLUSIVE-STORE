export type BrandGroup = 'all' | 'makeup' | 'skincare' | 'haircare' | 'fragrance' | 'ayurveda';

export interface BrandEntry {
  id: number;
  name: string;
  group: Exclude<BrandGroup, 'all'>;
  tagline: string;
  offer: string;
}

export const NATURE_VIBES_INFO = {
  name: 'Nature Vibes',
  url: 'https://naturevibes.co.in/',
  logoUrl: '/assets/aistudio/cbe56044-d824-4b59-a30e-fa686d858c35F_78184a8e.png',
  badge: 'স্পেশাল ক্যাটাগরি · অফিসিয়াল পার্টনার',
  title: '100% Ayurvedic & Botanical Care',
  description:
    'Nature Vibes (naturevibes.co.in) নিয়ে এসেছে ১০০% আয়ুর্বেদিক, বোটানিক্যাল ও প্রফেশনাল-গ্রেড স্কিনকেয়ার। তুলসী-চন্দন অ্যাকনে কেয়ার রেঞ্জ, অ্যালোভেরা ও টি ট্রি জেল এবং খাঁটি ন্যাচারাল উবটান — প্যারাবেন ও ক্ষতিকর রাসায়নিক মুক্ত নিরাপদ যত্ন।',
  highlights: [
    '১০০% আয়ুর্বেদিক ও ভেষজ উপাদান',
    'সেলুন ও প্রতিদিনের ব্যবহারের উপযোগী',
    'সারা দেশে ক্যাশ অন ডেলিভারি সুবিধা',
  ],
};

export const BRAND_DIRECTORY: BrandEntry[] = [
  { id: 1, name: 'Lakmé', group: 'makeup', tagline: 'আইকনিক ভারতীয় মেকআপ ও গ্লো', offer: '৩০% পর্যন্ত ছাড়' },
  { id: 2, name: 'Lotus Herbals', group: 'skincare', tagline: 'ভেষজ স্কিনকেয়ার ও সানস্ক্রিন', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 3, name: 'Mamaearth', group: 'skincare', tagline: 'টক্সিন-মুক্ত ত্বক ও চুলের যত্ন', offer: '২০% পর্যন্ত ছাড়' },
  { id: 4, name: 'Himalaya', group: 'ayurveda', tagline: 'নিম, অ্যালো ও প্রাকৃতিক আয়ুর্বেদ', offer: '১৫% পর্যন্ত ছাড়' },
  { id: 5, name: 'Dabur', group: 'ayurveda', tagline: 'ঐতিহ্যবাহী ভেষজ ও হেলথ কেয়ার', offer: 'বিশেষ কম্বো ডিল' },
  { id: 6, name: 'Joy', group: 'skincare', tagline: 'প্রতিদিনের আর্দ্রতা ও ফ্রেস কেয়ার', offer: '₹199 থেকে শুরু' },
  { id: 7, name: 'Emami', group: 'ayurveda', tagline: 'বোরোপ্লাস, নবরত্ন ও ভেষজ পণ্য', offer: '২০% পর্যন্ত ছাড়' },
  { id: 8, name: 'Boroplus', group: 'skincare', tagline: 'অ্যান্টিসেপ্টিক ক্রিম ও বডি লোশন', offer: 'সেরা বাজেট ডিল' },
  { id: 9, name: 'Patanjali', group: 'ayurveda', tagline: 'খাঁটি আয়ুর্বেদিক দৈনন্দিন যত্ন', offer: '১০% পর্যন্ত ছাড়' },
  { id: 10, name: 'Jovees', group: 'skincare', tagline: 'হারবাল ফেশিয়াল ও স্কিন ট্রিটমেন্ট', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 11, name: 'Good Vibes', group: 'skincare', tagline: 'প্রাকৃতিক সিরাম, টোনার ও ফেসওয়াশ', offer: 'কম্বো অফার চালু' },
  { id: 12, name: 'Plum', group: 'skincare', tagline: '১০০% ভেগান ও ক্লিন বিউটি', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 13, name: 'Sugar Cosmetics', group: 'makeup', tagline: 'দীর্ঘস্থায়ী বোল্ড লিপ ও ফেস মেকআপ', offer: '২০% পর্যন্ত ছাড়' },
  { id: 14, name: 'Blue Heaven', group: 'makeup', tagline: 'সাশ্রয়ী রঙিন মেকআপ ও কাজল', offer: '₹149 থেকে শুরু' },
  { id: 15, name: 'Elle 18', group: 'makeup', tagline: 'তরুণীদের প্রিয় বাজেট কালার কসমেটিক্স', offer: 'ফ্ল্যাট ১৫% ছাড়' },
  { id: 16, name: 'Swiss Beauty', group: 'makeup', tagline: 'ট্রেন্ডিং কনসিলার, ব্লাশ ও প্যালেট', offer: '৩০% পর্যন্ত ছাড়' },
  { id: 17, name: 'Insight Cosmetics', group: 'makeup', tagline: 'হাই-পিগমেন্ট বাজেট মেকআপ', offer: '₹99 থেকে শুরু' },
  { id: 18, name: 'Mars Cosmetics', group: 'makeup', tagline: 'ক্রিয়েটিভ আই ও লিপ কালেকশন', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 19, name: 'Renee Cosmetics', group: 'makeup', tagline: 'প্রিমিয়াম স্টিক ও গ্লো মেকআপ', offer: '২০% পর্যন্ত ছাড়' },
  { id: 20, name: 'Faces Canada', group: 'makeup', tagline: 'ক্লাসিক কাজল, কমপ্যাক্ট ও লিপস্টিক', offer: '৩০% পর্যন্ত ছাড়' },
  { id: 21, name: 'Minimalist', group: 'skincare', tagline: 'সায়েন্স-ব্যাকড অ্যাক্টিভ স্কিন সিরাম', offer: 'এক্সক্লুসিভ অফার' },
  { id: 22, name: 'The Derma Co', group: 'skincare', tagline: 'ডার্মাটোলজিস্ট ডিজাইনড ট্রিটমেন্ট', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 23, name: 'Dot & Key', group: 'skincare', tagline: 'ফ্রুট অ্যাক্টিভ ও সানস্ক্রিন জেল', offer: '২০% পর্যন্ত ছাড়' },
  { id: 24, name: 'Aqualogica', group: 'skincare', tagline: 'হাইড্রেটিং ডিউই সানস্ক্রিন ও মিস্ট', offer: 'ফ্ল্যাট ১৫% ছাড়' },
  { id: 25, name: 'Pilgrim', group: 'skincare', tagline: 'বিশ্বমানের কোরিয়ান ও ফ্রেঞ্চ বিউটি', offer: '৩০% পর্যন্ত ছাড়' },
  { id: 26, name: 'Foxtale', group: 'skincare', tagline: 'সহজ ও কার্যকরী ডেইলি স্কিনকেয়ার', offer: '২০% পর্যন্ত ছাড়' },
  { id: 27, name: 'Deconstruct', group: 'skincare', tagline: 'জেন্টল ও ক্লিনিক্যাল সিরাম ফর্মুলা', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 28, name: 'Streax', group: 'haircare', tagline: 'হেয়ার কালার, সিরাম ও শাইন কেয়ার', offer: '২০% পর্যন্ত ছাড়' },
  { id: 29, name: 'Wild Stone', group: 'fragrance', tagline: 'পুরুষদের দীর্ঘস্থায়ী পারফিউম ও ডিও', offer: '৩০% পর্যন্ত ছাড়' },
  { id: 30, name: 'Bella Vita', group: 'fragrance', tagline: 'লাক্সারি ও দে পারফিউম ও গিফট সেট', offer: '৩৫% পর্যন্ত ছাড়' },
  { id: 31, name: 'Indulekha', group: 'haircare', tagline: 'ভৃঙ্গরাজ আয়ুর্বেদিক হেয়ার অয়েল', offer: '১৫% পর্যন্ত ছাড়' },
  { id: 32, name: 'Parachute', group: 'haircare', tagline: 'বিশুদ্ধ নারকেল ও অ্যাডভান্সড অয়েল', offer: 'ভ্যালু প্যাক ডিল' },
  { id: 33, name: 'Livon', group: 'haircare', tagline: 'ফ্রিজ-ফ্রি সিল্কি হেয়ার সিরাম', offer: '২০% পর্যন্ত ছাড়' },
  { id: 34, name: 'Bajaj Almond Drops', group: 'haircare', tagline: 'ভিটামিন ই সমৃদ্ধ নন-স্টিকি অয়েল', offer: '১৫% পর্যন্ত ছাড়' },
  { id: 35, name: 'Nihar Naturals', group: 'haircare', tagline: 'শান্তি আমলা ও পুষ্টিকর হেয়ার অয়েল', offer: 'ভ্যালু প্যাক অফার' },
  { id: 36, name: 'Navratna', group: 'haircare', tagline: 'কুলিং আয়ুর্বেদিক ম্যাসাজ অয়েল', offer: '১৫% পর্যন্ত ছাড়' },
  { id: 37, name: 'Kesh King', group: 'haircare', tagline: 'চুল পড়া কমাতে ভেষজ অয়েল ও শ্যাম্পু', offer: '২০% পর্যন্ত ছাড়' },
  { id: 38, name: 'Meera', group: 'haircare', tagline: 'ঐতিহ্যবাহী হারবাল শ্যাম্পু ও পাউডার', offer: 'কম্বো অফার চালু' },
  { id: 39, name: 'Trichup', group: 'haircare', tagline: 'কেরাটিন ও আয়ুর্বেদিক হেয়ার কেয়ার', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 40, name: 'Sesa', group: 'haircare', tagline: 'খাঁটি ক্ষীরপাক আয়ুর্বেদিক অয়েল', offer: '২০% পর্যন্ত ছাড়' },
  { id: 41, name: 'Indus Valley', group: 'ayurveda', tagline: 'অর্গানিক হেয়ার কালার ও জেল কেয়ার', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 42, name: 'Vedix', group: 'ayurveda', tagline: 'পার্সোনালাইজড আয়ুর্বেদিক হেয়ার ও স্কিন', offer: '৩০% পর্যন্ত ছাড়' },
  { id: 43, name: 'Arata', group: 'haircare', tagline: 'কার্লি হেয়ার ও ক্লিন স্টাইলিং জেল', offer: '২০% পর্যন্ত ছাড়' },
  { id: 44, name: 'Bare Anatomy', group: 'haircare', tagline: 'কাস্টম সায়েন্স হেয়ার মাস্ক ও শ্যাম্পু', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 45, name: 'True Frog', group: 'haircare', tagline: 'সালফেট-মুক্ত কার্ল কেয়ার ও ময়েশ্চার', offer: '২০% পর্যন্ত ছাড়' },
  { id: 46, name: 'Fix My Curls', group: 'haircare', tagline: 'কোঁকড়ানো চুলের প্রোটিন ও বাটার কেয়ার', offer: '১৫% পর্যন্ত ছাড়' },
  { id: 47, name: 'Anveya', group: 'haircare', tagline: 'অর্গানিক হেয়ার স্পা ও এসেনশিয়াল অয়েল', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 48, name: 'St.Botanica', group: 'haircare', tagline: 'বায়োটিন, আরগান ও বোটানিক্যাল যত্ন', offer: '৩০% পর্যন্ত ছাড়' },
  { id: 49, name: 'The Ayurveda Co. (T.A.C.)', group: 'ayurveda', tagline: 'কুমকুমাদি ও মডার্ন আয়ুর্বেদিক বিউটি', offer: '২৫% পর্যন্ত ছাড়' },
  { id: 50, name: 'RAS Luxury Oils', group: 'ayurveda', tagline: 'ফার্ম-টু-ফেস প্রিমিয়াম বোটানিক্যাল অয়েল', offer: 'এক্সক্লুসিভ কালেকশন' },
  { id: 51, name: 'Juicy Chemistry', group: 'ayurveda', tagline: 'সার্টিফায়েড অর্গানিক কোল্ড-প্রেসড কেয়ার', offer: '১৫% পর্যন্ত ছাড়' },
  { id: 52, name: 'Soulflower', group: 'ayurveda', tagline: 'রোজমেরি এসেনশিয়াল অয়েল ও সোপ', offer: '২০% পর্যন্ত ছাড়' },
  { id: 53, name: 'Vilvah', group: 'skincare', tagline: 'ফ্রেশ গোট মিল্ক ও প্রাকৃতিক স্কিনকেয়ার', offer: '১৫% পর্যন্ত ছাড়' },
];

export const BRAND_GROUP_LABELS: { id: BrandGroup; label: string }[] = [
  { id: 'all', label: 'All (53)' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'haircare', label: 'Haircare' },
  { id: 'fragrance', label: 'Fragrance' },
  { id: 'ayurveda', label: 'Ayurveda' },
];
