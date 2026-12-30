import { useEffect, useState, type FormEvent } from 'react';
import { Heart, Minus, Plus, Star, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product, ProductReview, ProductShade } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onOpenTryOn: (product: Product) => void;
}

export function ProductDetailModal({ product, onClose, onOpenTryOn }: ProductDetailModalProps) {
  const {
    user,
    wishlistIds,
    addToBag,
    toggleWishlist,
    fetchProductReviews,
    submitProductReview,
    deleteProductReview,
    signInWithGoogle,
    showToast,
  } = useStore();

  const [selectedShade, setSelectedShade] = useState<ProductShade | undefined>(
    product.shades?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [ratingInput, setRatingInput] = useState(5);
  const [titleInput, setTitleInput] = useState('');
  const [commentInput, setCommentInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);
  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  useEffect(() => {
    let active = true;
    setReviewsLoading(true);
    void fetchProductReviews(product.id)
      .then((list) => {
        if (active) setReviews(list);
      })
      .finally(() => {
        if (active) setReviewsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchProductReviews, product.id]);

  const handleReviewSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim() || commentInput.trim().length < 5) {
      showToast('অনুগ্রহ করে সংক্ষিপ্ত শিরোনাম ও রিভিউ লিখুন (কমপক্ষে ৫ অক্ষর)');
      return;
    }
    setSubmitting(true);
    try {
      await submitProductReview({
        productId: product.id,
        rating: ratingInput,
        title: titleInput,
        comment: commentInput,
        verifiedShade: selectedShade?.name,
      });
      setTitleInput('');
      setCommentInput('');
      setRatingInput(5);
      const updated = await fetchProductReviews(product.id);
      setReviews(updated);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to post review');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    await deleteProductReview(reviewId);
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D2B1B]/55 backdrop-blur-[2px]">
      <div className="bg-[#FAFBF9] border border-[#D6E0D5] max-w-5xl w-full max-h-[92vh] overflow-y-auto relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 p-2 bg-white border border-[#D6E0D5] text-[#0D2B1B] hover:border-[#0D4023] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch bg-white border-b border-[#D6E0D5]">
          <div className="md:col-span-6 bg-[#ECF1EB] aspect-[4/3] md:aspect-auto md:min-h-[420px]">
            <ProductVisual product={product} selectedHex={selectedShade?.hex} />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col">
            <div className="text-xs uppercase tracking-[0.08em] text-[#495E51] mb-1.5">
              {product.brand} · {product.subCategory}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0D2B1B] leading-tight">
              {product.title}
            </h2>

            <div className="flex items-center gap-2 text-xs text-[#495E51] mt-3 tabular-nums">
              <span className="inline-flex items-center gap-1 text-[#0D2B1B] font-medium">
                <Star className="w-3.5 h-3.5 fill-[#0D4023] text-[#0D4023]" />
                {product.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{(product.reviewCount + reviews.length).toLocaleString('en-IN')} রিভিউ</span>
              <span aria-hidden="true">·</span>
              <span>{product.volume}</span>
            </div>

            <div className="flex items-baseline gap-3 mt-5 tabular-nums">
              <span className="text-2xl font-semibold text-[#0D2B1B]">₹{product.price}</span>
              <span className="text-sm text-[#495E51] line-through">MRP ₹{product.mrp}</span>
              <span className="text-xs font-medium text-[#558056]">{discountPct}% ছাড়</span>
            </div>
            <p className="text-xs text-[#495E51] mt-1">
              সকল ট্যাক্স অন্তর্ভুক্ত · স্টকে আছে ({product.stock}টি বাকি)
            </p>

            <p className="text-sm text-[#2C4235] leading-relaxed mt-5">
              {product.description}
            </p>

            {product.shades && product.shades.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="text-[#495E51]">
                    Shade: <strong className="text-[#0D2B1B] font-medium">{selectedShade?.name}</strong>
                    {selectedShade?.finish ? ` · ${selectedShade.finish}` : ''}
                  </span>
                  {product.tryOnType && (
                    <button
                      type="button"
                      onClick={() => onOpenTryOn(product)}
                      className="text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer"
                    >
                      Try shade virtually
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.shades.map((shade) => (
                    <button
                      key={shade.name}
                      type="button"
                      onClick={() => setSelectedShade(shade)}
                      title={shade.name}
                      className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-105 cursor-pointer ${
                        selectedShade?.name === shade.name
                          ? 'border-[#0D4023] ring-2 ring-[#558056]/25'
                          : 'border-white shadow-sm'
                      }`}
                      style={{ backgroundColor: shade.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#D6E0D5] bg-[#FAFBF9]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-[#0D2B1B] hover:bg-[#ECF1EB] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="p-2.5 text-[#0D2B1B] hover:bg-[#ECF1EB] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  void addToBag(product, {
                    shadeName: selectedShade?.name,
                    shadeHex: selectedShade?.hex,
                    quantity,
                  });
                }}
                className="flex-1 min-w-[160px] py-3 px-6 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity cursor-pointer whitespace-nowrap"
              >
                Add to Bag · ₹{product.price * quantity}
              </button>

              <button
                type="button"
                onClick={() => void toggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`p-3 border transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#558056] text-[#558056] bg-[#E8F3F8]'
                    : 'border-[#D6E0D5] text-[#495E51] hover:border-[#0D4023] hover:text-[#0D4023]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Formula Details & Reviews */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-6">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#0D2B1B] mb-2">
                মূল উপাদানসমূহ
              </h3>
              <p className="text-sm text-[#2C4235] leading-relaxed">
                {product.keyIngredients.join(' · ')}
              </p>
            </div>

            <div className="border-t border-[#D6E0D5] pt-5">
              <h3 className="font-serif text-xl font-semibold text-[#0D2B1B] mb-2">
                ব্যবহারের নিয়ম
              </h3>
              <p className="text-sm text-[#2C4235] leading-relaxed">{product.howToUse}</p>
            </div>

            <div className="border-t border-[#D6E0D5] pt-5">
              <h3 className="font-serif text-xl font-semibold text-[#0D2B1B] mb-2">
                বিশেষত্ব
              </h3>
              <ul className="space-y-1.5 text-sm text-[#2C4235]">
                {product.benefits.map((b) => (
                  <li key={b}>— {b}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-7 border-t md:border-t-0 md:border-l border-[#D6E0D5] pt-6 md:pt-0 md:pl-8">
            <h3 className="font-serif text-2xl font-semibold text-[#0D2B1B] mb-4">
              গ্রাহকদের রিভিউ
            </h3>

            {/* Write review form */}
            {user ? (
              <form onSubmit={handleReviewSubmit} className="bg-white border border-[#D6E0D5] p-4 mb-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#0D2B1B]">আপনার রিভিউ লিখুন</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRatingInput(n)}
                        aria-label={`Rate ${n} stars`}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            n <= ratingInput ? 'fill-[#0D4023] text-[#0D4023]' : 'text-[#C5D3C3]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  maxLength={100}
                  placeholder="শিরোনাম (যেমন: দারুণ রঙ ও দীর্ঘস্থায়ী)"
                  className="w-full px-3 py-2 text-sm bg-[#FAFBF9] border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                />
                <textarea
                  rows={2}
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  maxLength={800}
                  placeholder="আপনার ত্বক বা চুলে প্রোডাক্টটি কেমন কাজ করেছে তা লিখুন..."
                  className="w-full px-3 py-2 text-sm bg-[#FAFBF9] border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023] resize-none"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-2 bg-brand-gradient bg-brand-gradient-hover text-white text-xs font-medium transition-opacity disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? 'পোস্ট হচ্ছে...' : 'Post Review'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-[#D6E0D5] p-4 mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#495E51]">
                  এই প্রোডাক্ট সম্পর্কে আপনার অভিজ্ঞতা শেয়ার করতে Google দিয়ে সাইন ইন করুন।
                </p>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="text-xs font-medium text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer"
                >
                  Sign In
                </button>
              </div>
            )}

            {reviewsLoading ? (
              <p className="text-sm text-[#495E51]">রিভিউ লোড হচ্ছে...</p>
            ) : reviews.length === 0 ? (
              <p className="text-sm text-[#495E51]">
                এখনও কোনো রিভিউ নেই। আপনি প্রথম রিভিউটি লিখুন।
              </p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <article key={rev.id} className="pb-4 border-b border-[#D6E0D5] last:border-b-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-[#495E51]">
                          <span className="inline-flex items-center gap-0.5 text-[#0D4023] font-medium tabular-nums">
                            {rev.rating}.0 <Star className="w-3 h-3 fill-current" />
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#0D2B1B]">{rev.title}</span>
                        </div>
                        <p className="text-xs text-[#495E51] mt-0.5">
                          {rev.authorName}
                          {rev.verifiedShade ? ` · শেড: ${rev.verifiedShade}` : ''} · {rev.createdAtText}
                        </p>
                      </div>
                      {user?.uid === rev.authorId && (
                        <button
                          type="button"
                          onClick={() => void handleDeleteReview(rev.id)}
                          aria-label="Delete your review"
                          className="text-[#495E51] hover:text-[#558056] cursor-pointer p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-[#2C4235] leading-relaxed mt-2">{rev.comment}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
