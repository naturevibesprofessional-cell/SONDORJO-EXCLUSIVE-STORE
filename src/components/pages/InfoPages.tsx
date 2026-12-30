import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ExternalLink,
  Gift,
  Leaf,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND_DIRECTORY, NATURE_VIBES_INFO } from '../../data/brands';
import { EXCLUSIVE_HOUSES, PRODUCTS } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';

function InfoBreadcrumb({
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

/* About Page */
export function AboutPage({
  onOpenNatureVibes,
  onGoHome,
}: {
  onOpenNatureVibes: () => void;
  onGoHome: () => void;
}) {
  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <InfoBreadcrumb label="About Us" onGoHome={onGoHome} />

      <div className="bg-hero-mist border border-[#C8D6C6] rounded-2xl p-8 sm:p-12 mb-10">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0D4023] mb-3">
          <Leaf className="w-4 h-4 fill-[#0D4023]" />
          আমাদের গল্প
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2B1B] leading-tight max-w-3xl">
          SONDORJO EXCLUSIVE STORE — প্রকৃতি ও সৌন্দর্যের বিশ্বস্ত মেলবন্ধন
        </h1>
        <p className="text-sm sm:text-base text-[#2C4235] leading-relaxed mt-4 max-w-3xl">
          আমাদের লক্ষ্য ভারতের সেরা {BRAND_DIRECTORY.length}টি বিউটি, স্কিনকেয়ার, হেয়ারকেয়ার ও আয়ুর্বেদিক ব্র্যান্ডকে ১০০% আসল নিশ্চয়তা এবং সাশ্রয়ী দামে আপনার হাতের নাগালে পৌঁছে দেওয়া। প্রতিটি পণ্য সরাসরি অনুমোদিত ব্র্যান্ড ও ল্যাব থেকে সংগৃহীত।
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#C8D6C6]">
          <div>
            <p className="font-serif text-3xl font-bold text-[#0D4023]">{BRAND_DIRECTORY.length}+</p>
            <p className="text-xs text-[#495E51] mt-1">বিশ্বস্ত ব্র্যান্ড</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-bold text-[#0D4023]">{PRODUCTS.length}+</p>
            <p className="text-xs text-[#495E51] mt-1">কিউরেটেড পণ্য</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-bold text-[#0D4023]">100%</p>
            <p className="text-xs text-[#495E51] mt-1">আসল ও অথেনটিক</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-bold text-[#0D4023]">7 Days</p>
            <p className="text-xs text-[#495E51] mt-1">সহজ রিটার্ন সুবিধা</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <div className="bg-white border border-[#D6E0D5] p-8">
          <p className="text-xs text-[#558056] font-medium mb-1">House of Sondorjo</p>
          <h2 className="font-serif text-3xl font-semibold text-[#0D2B1B] mb-5">
            Our Signature Beauty Houses
          </h2>
          <div className="space-y-4">
            {EXCLUSIVE_HOUSES.map((house, i) => (
              <div key={house.name} className="pt-3 border-t border-[#DCE5DA]">
                <p className="text-xs text-[#558056] tabular-nums">0{i + 1}.</p>
                <p className="font-serif text-xl font-semibold text-[#0D2B1B]">{house.name}</p>
                <p className="text-xs text-[#495E51] mt-1">{house.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0D4023] text-white p-8 flex flex-col justify-between">
          <div>
            <img
              src={NATURE_VIBES_INFO.logoUrl}
              alt="Nature Vibes Professional logo"
              className="w-16 h-16 rounded-xl object-contain bg-white p-1.5 mb-4 shadow-sm"
            />
            <p className="text-xs uppercase tracking-[0.12em] text-[#CBE0CD] mb-2">
              Official Special Partner
            </p>
            <h2 className="font-serif text-3xl font-semibold mb-3">
              {NATURE_VIBES_INFO.name}
            </h2>
            <p className="text-sm text-[#E9F2EA] leading-relaxed">
              {NATURE_VIBES_INFO.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              type="button"
              onClick={onOpenNatureVibes}
              className="px-5 py-2.5 bg-white text-[#0D4023] text-xs font-semibold hover:bg-[#ECF1EB] cursor-pointer"
            >
              View Nature Vibes Page
            </button>
            <a
              href={NATURE_VIBES_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-white/50 text-white text-xs font-medium hover:bg-white/10"
            >
              naturevibes.co.in
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Contact & FAQ Page */
const FAQS = [
  {
    q: 'অর্ডার কত দিনে ডেলিভারি হয়?',
    a: 'অর্ডার কনফার্ম হওয়ার ২৪ ঘণ্টার মধ্যে ডিসপ্যাচ করা হয়। সাধারণত ৩ থেকে ৫ কার্যদিবসের মধ্যে আপনার ঠিকানায় পৌঁছে যাবে।',
  },
  {
    q: 'ক্যাশ অন ডেলিভারি (COD) সুবিধা কি আছে?',
    a: 'হ্যাঁ, আমাদের স্টোরের সকল অর্ডারেই ক্যাশ অন ডেলিভারি এবং অনলাইন পেমেন্ট সুবিধা রয়েছে।',
  },
  {
    q: 'পণ্য পছন্দ না হলে রিটার্ন করার নিয়ম কী?',
    a: 'ডেলিভারির ৭ দিনের মধ্যে ক্ষতিগ্রস্ত বা ভুল পণ্য সহজেই রিটার্ন বা এক্সচেঞ্জ করতে পারবেন।',
  },
  {
    q: 'Nature Vibes প্রোডাক্টগুলো কি আসল?',
    a: 'হ্যাঁ, Nature Vibes আমাদের অফিসিয়াল Special Category পার্টনার। প্রতিটি পণ্য সরাসরি naturevibes.co.in থেকে সংগৃহীত।',
  },
];

export function ContactPage({ onGoHome }: { onGoHome: () => void }) {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    showToast('ধন্যবাদ! আপনার বার্তাটি আমাদের সাপোর্ট টিম পেয়েছে।');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <InfoBreadcrumb label="Contact & Help" onGoHome={onGoHome} />
      <div className="mb-8">
        <p className="text-xs text-[#558056] font-medium mb-1">সহায়তা ও যোগাযোগ</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2B1B]">
          Contact Us & Help Center
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#D6E0D5] p-8 space-y-4"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#0D2B1B] mb-1">
            আমাদের বার্তা পাঠান
          </h2>
          <p className="text-xs text-[#495E51] mb-4">
            অর্ডার, প্রোডাক্ট বা Special Offer সম্পর্কিত যেকোনো প্রশ্নের জন্য লিখুন।
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#495E51] mb-1">আপনার নাম</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: অদিতি সেন"
                className="w-full px-3 py-2.5 text-sm bg-[#FAFBF9] border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#495E51] mb-1">ইমেইল</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 text-sm bg-[#FAFBF9] border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#495E51] mb-1">বার্তা</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="আপনার প্রশ্ন বা মতামত লিখুন..."
              className="w-full px-3 py-2.5 text-sm bg-[#FAFBF9] border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#0D4023] hover:bg-[#082B17] text-white text-sm font-medium cursor-pointer"
          >
            বার্তা পাঠান
          </button>
        </form>

        {/* Contact Info + FAQ */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#ECF1EB] border border-[#D6E0D5] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#0D4023] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#0D2B1B]">ইমেইল সাপোর্ট</p>
                <p className="text-xs text-[#495E51]">naturevibesprofessional@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#0D4023] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#0D2B1B]">কাস্টমার কেয়ার সময়</p>
                <p className="text-xs text-[#495E51]">সোম – শনি, সকাল ১০:০০ – সন্ধ্যা ৭:০০</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#0D4023] mt-1 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#0D2B1B]">সারা দেশে ডেলিভারি</p>
                <p className="text-xs text-[#495E51]">পশ্চিমবঙ্গসহ সমগ্র ভারতে দ্রুত শিপিং।</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#D6E0D5] p-6">
            <h3 className="font-serif text-xl font-semibold text-[#0D2B1B] mb-4">
              সাধারণ প্রশ্নোত্তর (FAQ)
            </h3>
            <div className="divide-y divide-[#D6E0D5]">
              {FAQS.map((f, idx) => (
                <div key={f.q} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenFaq((v) => (v === idx ? null : idx))}
                    className="w-full flex items-center justify-between text-left text-xs font-semibold text-[#0D2B1B] cursor-pointer"
                  >
                    <span>{f.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#558056] shrink-0 transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="text-xs text-[#495E51] leading-relaxed mt-2">{f.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Shipping & Returns Page */
export function ShippingReturnsPage({
  onOpenOrders,
  onGoHome,
}: {
  onOpenOrders: () => void;
  onGoHome: () => void;
}) {
  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-12">
      <InfoBreadcrumb label="Shipping & Returns" onGoHome={onGoHome} />
      <div className="mb-8">
        <p className="text-xs text-[#558056] font-medium mb-1">ডেলিভারি ও রিটার্ন নীতি</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#0D2B1B]">
          Shipping, Returns & Order Tracking
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <div className="bg-white border border-[#D6E0D5] p-6">
          <Truck className="w-5 h-5 text-[#0D4023] mb-3" />
          <h2 className="font-serif text-xl font-semibold text-[#0D2B1B]">ফ্রি ডেলিভারি</h2>
          <p className="text-xs text-[#495E51] mt-2 leading-relaxed">
            ₹499 বা তার বেশি অর্ডারে এবং Special Offer সদস্যদের প্রতিটি অর্ডারে ফ্রি এক্সপ্রেস শিপিং।
          </p>
        </div>
        <div className="bg-white border border-[#D6E0D5] p-6">
          <RotateCcw className="w-5 h-5 text-[#0D4023] mb-3" />
          <h2 className="font-serif text-xl font-semibold text-[#0D2B1B]">৭ দিনের রিটার্ন</h2>
          <p className="text-xs text-[#495E51] mt-2 leading-relaxed">
            পণ্য হাতে পাওয়ার ৭ দিনের মধ্যে ক্ষতিগ্রস্ত বা ভুল প্রোডাক্ট ঝামেলামুক্তভাবে রিটার্ন করুন।
          </p>
        </div>
        <div className="bg-white border border-[#D6E0D5] p-6">
          <Gift className="w-5 h-5 text-[#0D4023] mb-3" />
          <h2 className="font-serif text-xl font-semibold text-[#0D2B1B]">ক্যাশ অন ডেলিভারি</h2>
          <p className="text-xs text-[#495E51] mt-2 leading-relaxed">
            পণ্য হাতে পেয়ে নিশ্চিন্তে নগদ পেমেন্ট করার সম্পূর্ণ সুবিধা রয়েছে।
          </p>
        </div>
        <div className="bg-white border border-[#D6E0D5] p-6">
          <ShieldCheck className="w-5 h-5 text-[#0D4023] mb-3" />
          <h2 className="font-serif text-xl font-semibold text-[#0D2B1B]">১০০% নিরাপদ প্যাকিং</h2>
          <p className="text-xs text-[#495E51] mt-2 leading-relaxed">
            লিক-প্রুফ ও সুরক্ষিত প্যাকেজিংয়ের মাধ্যমে প্রতিটি প্রোডাক্ট পাঠানো হয়।
          </p>
        </div>
      </div>

      <div className="bg-hero-mist border border-[#C8D6C6] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#0D2B1B]">
            আপনার অর্ডারটি ট্র্যাক করুন
          </h3>
          <p className="text-xs text-[#495E51] mt-1">
            আপনার অ্যাকাউন্টের অর্ডার হিস্ট্রিতে গিয়ে বর্তমান স্ট্যাটাস ও ঠিকানা দেখুন।
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenOrders}
          className="px-6 py-3 bg-[#0D4023] text-white text-xs font-medium hover:bg-[#082B17] cursor-pointer whitespace-nowrap"
        >
          Track My Orders
        </button>
      </div>
    </div>
  );
}

/* Privacy / Terms Page */
export function PolicyPage({
  type,
  onGoHome,
}: {
  type: 'privacy' | 'terms';
  onGoHome: () => void;
}) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="max-w-[960px] mx-auto px-6 py-8 md:py-12">
      <InfoBreadcrumb label={isPrivacy ? 'Privacy Policy' : 'Terms of Service'} onGoHome={onGoHome} />
      <h1 className="font-serif text-4xl font-semibold text-[#0D2B1B] mb-6">
        {isPrivacy ? 'Privacy Policy (গোপনীয়তা নীতি)' : 'Terms of Service (শর্তাবলী)'}
      </h1>
      <div className="bg-white border border-[#D6E0D5] p-8 space-y-5 text-sm text-[#2C4235] leading-relaxed">
        {isPrivacy ? (
          <>
            <p>
              SONDORJO EXCLUSIVE STORE আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে সর্বোচ্চ গুরুত্ব দেয়। অর্ডার ডেলিভারি ও অ্যাকাউন্ট পরিচালনার জন্য কেবল প্রয়োজনীয় নাম, ফোন নম্বর, ইমেইল এবং ঠিকানা সংরক্ষণ করা হয়।
            </p>
            <p>
              আমরা কখনোই আপনার তথ্য তৃতীয় কোনো প্রতিষ্ঠানের কাছে বিক্রি করি না। আপনার অ্যাকাউন্ট ও ঠিকানা যেকোনো সময় প্রোফাইল সেকশন থেকে আপডেট করা যাবে।
            </p>
          </>
        ) : (
          <>
            <p>
              SONDORJO EXCLUSIVE STORE থেকে অর্ডার করার মাধ্যমে আপনি নিশ্চিত করছেন যে প্রদত্ত ডেলিভারি তথ্য সঠিক। সকল পণ্যের মূল্য ভারতীয় রুপিতে (₹) দেখানো হয় এবং প্রযোজ্য কর অন্তর্ভুক্ত থাকে।
            </p>
            <p>
              কুপন কোড (SONDORJO15, WELCOME100, SPECIAL20) নির্দিষ্ট ন্যূনতম কার্ট মূল্যের ওপর প্রযোজ্য এবং একটি অর্ডারে একটি কোড ব্যবহার করা যাবে।
            </p>
          </>
        )}
      </div>
    </div>
  );
}
