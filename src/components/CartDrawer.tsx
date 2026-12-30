import { useMemo, useState, type FormEvent } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { PRODUCTS, PROMO_CODES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { OrderRecord } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  onClose: () => void;
  onOpenOrders: () => void;
}

export function CartDrawer({ onClose, onOpenOrders }: CartDrawerProps) {
  const {
    user,
    profile,
    cart,
    subtotal,
    mrpTotal,
    updateCartQuantity,
    removeFromBag,
    placeOrder,
    signInWithGoogle,
    showToast,
  } = useStore();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI_CARD'>('COD');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [shipping, setShipping] = useState({
    name: profile?.displayName || user?.displayName || '',
    phone: profile?.phone || '',
    address: profile?.address || '',
    city: profile?.city || '',
    state: profile?.state || '',
    postalCode: profile?.postalCode || '',
  });

  const promoObj = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const promoDiscount = useMemo(() => {
    if (!promoObj || subtotal < promoObj.minCart) return 0;
    return promoObj.type === 'percent'
      ? Math.round((subtotal * promoObj.value) / 100)
      : promoObj.value;
  }, [promoObj, subtotal]);

  const mrpSavings = Math.max(0, mrpTotal - subtotal);
  const freeShippingThreshold = 499;
  const shippingFee = profile?.eliteMember || subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 49;
  const grandTotal = Math.max(0, subtotal - promoDiscount + shippingFee);
  const remainingForFreeShip = Math.max(0, freeShippingThreshold - subtotal);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const found = PROMO_CODES[code];
    if (!found) {
      showToast('কোডটি সঠিক নয়। SONDORJO15, WELCOME100 বা SPECIAL20 চেষ্টা করুন।');
      return;
    }
    if (subtotal < found.minCart) {
      showToast(`${code} ব্যবহার করতে আরও ₹${found.minCart - subtotal}-এর প্রোডাক্ট যোগ করুন`);
      return;
    }
    setAppliedPromo(code);
    showToast(`${code} প্রয়োগ হয়েছে (${found.label})`);
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast('অর্ডার নিশ্চিত করতে অনুগ্রহ করে Google দিয়ে সাইন ইন করুন।');
      return;
    }
    if (
      shipping.name.trim().length < 2 ||
      shipping.phone.trim().length < 7 ||
      shipping.address.trim().length < 5 ||
      shipping.city.trim().length < 2 ||
      shipping.state.trim().length < 2 ||
      shipping.postalCode.trim().length < 4
    ) {
      showToast('অনুগ্রহ করে ডেলিভারির সকল প্রয়োজনীয় তথ্য পূরণ করুন।');
      return;
    }

    setSubmitting(true);
    try {
      const order = await placeOrder(shipping, paymentMethod, appliedPromo);
      setConfirmedOrder(order);
      setStep('confirmed');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unable to place order');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0D2B1B]/50 backdrop-blur-[2px]">
      <div className="w-full max-w-md bg-[#FAFBF9] h-full flex flex-col border-l border-[#D6E0D5]">
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#D6E0D5] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0D2B1B]">
              {step === 'bag' ? 'Shopping Bag' : step === 'checkout' ? 'Delivery & Payment' : 'Order Confirmed'}
            </h2>
            {step === 'bag' && (
              <p className="text-xs text-[#495E51] tabular-nums mt-0.5">
                {cart.reduce((s, i) => s + i.quantity, 0)}টি প্রোডাক্ট
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-2 text-[#495E51] hover:text-[#0D2B1B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bag View */}
        {step === 'bag' && (
          <>
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <p className="font-serif text-2xl text-[#0D2B1B] mb-2">আপনার ব্যাগটি খালি</p>
                <p className="text-sm text-[#495E51] mb-6 max-w-xs leading-relaxed">
                  মেকআপ, স্কিনকেয়ার সিরাম, হেয়ার অয়েল এবং পছন্দের পারফিউম বেছে নিয়ে কেনাকাটা শুরু করুন।
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="px-6 py-3 bg-hero-mist border-b border-[#D6E0D5] text-xs text-[#0D2B1B]">
                  {shippingFee === 0 ? (
                    <span>এই অর্ডারে ফ্রি এক্সপ্রেস ডেলিভারি চালু হয়েছে।</span>
                  ) : (
                    <span className="tabular-nums">
                      ফ্রি এক্সপ্রেস ডেলিভারির জন্য আরও ₹{remainingForFreeShip}-এর প্রোডাক্ট যোগ করুন।
                    </span>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {cart.map((item) => {
                    const catalogProduct = PRODUCTS.find((p) => p.id === item.productId);
                    return (
                      <div key={item.id} className="flex gap-4 pb-4 border-b border-[#D6E0D5]">
                        <div className="w-20 h-20 bg-white border border-[#D6E0D5] shrink-0 overflow-hidden">
                          {catalogProduct ? (
                            <ProductVisual product={catalogProduct} selectedHex={item.shadeHex} />
                          ) : (
                            <div className="w-full h-full bg-[#ECF1EB] flex items-center justify-center text-[10px] font-medium text-[#0D4023] text-center p-1">
                              3-Item Combo
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-[11px] uppercase tracking-[0.06em] text-[#495E51] truncate">
                                {item.brand}
                              </p>
                              <p className="text-sm font-semibold text-[#0D2B1B] truncate">
                                {item.title}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => void removeFromBag(item.id)}
                              aria-label={`Remove ${item.title}`}
                              className="text-[#495E51] hover:text-[#558056] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {item.shadeName && (
                            <p className="text-xs text-[#495E51] mt-0.5 flex items-center gap-1.5">
                              {item.shadeHex && (
                                <span
                                  className="w-2.5 h-2.5 rounded-full inline-block border border-black/10"
                                  style={{ backgroundColor: item.shadeHex }}
                                />
                              )}
                              {item.shadeName}
                            </p>
                          )}
                          {item.comboSummary && (
                            <p className="text-xs text-[#495E51] mt-1 line-clamp-2">
                              {item.comboSummary}
                            </p>
                          )}

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-[#D6E0D5] bg-white">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => void updateCartQuantity(item.id, item.quantity - 1)}
                                className="p-1.5 text-[#0D2B1B] hover:bg-[#ECF1EB] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => void updateCartQuantity(item.id, item.quantity + 1)}
                                className="p-1.5 text-[#0D2B1B] hover:bg-[#ECF1EB] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="text-right tabular-nums">
                              <p className="text-sm font-semibold text-[#0D2B1B]">
                                ₹{item.unitPrice * item.quantity}
                              </p>
                              {item.mrp > item.unitPrice && (
                                <p className="text-[11px] text-[#495E51] line-through">
                                  ₹{item.mrp * item.quantity}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Promo Code Box */}
                  <div className="pt-1">
                    <label className="block text-xs font-medium text-[#495E51] mb-1.5">
                      অফার কোড (চেষ্টা করুন: SONDORJO15 বা WELCOME100)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="প্রোমো কোড লিখুন"
                        className="flex-1 px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-4 py-2 border border-[#0D4023] text-[#0D4023] text-xs font-medium hover:bg-brand-gradient hover:text-white hover:border-transparent transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply
                      </button>
                    </div>
                    {appliedPromo && promoDiscount > 0 && (
                      <div className="flex items-center justify-between text-xs text-[#0D4023] mt-2">
                        <span>{appliedPromo} প্রয়োগ হয়েছে (−₹{promoDiscount})</span>
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedPromo('');
                            setPromoInput('');
                          }}
                          className="underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Totals */}
                <div className="p-6 bg-white border-t border-[#D6E0D5] space-y-2.5 text-sm">
                  <div className="flex justify-between text-[#495E51] tabular-nums">
                    <span>মোট MRP</span>
                    <span>₹{mrpTotal}</span>
                  </div>
                  {mrpSavings > 0 && (
                    <div className="flex justify-between text-[#558056] tabular-nums">
                      <span>MRP-এর ওপর ছাড়</span>
                      <span>−₹{mrpSavings}</span>
                    </div>
                  )}
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-[#0D4023] tabular-nums">
                      <span>কুপন ({appliedPromo})</span>
                      <span>−₹{promoDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#495E51] tabular-nums">
                    <span>এক্সপ্রেস ডেলিভারি</span>
                    <span>{shippingFee === 0 ? 'ফ্রি' : `₹${shippingFee}`}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#D6E0D5] font-semibold text-[#0D2B1B] text-base tabular-nums">
                    <span>মোট প্রদেয়</span>
                    <span>₹{grandTotal}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShipping({
                        name: profile?.displayName || user?.displayName || shipping.name,
                        phone: profile?.phone || shipping.phone,
                        address: profile?.address || shipping.address,
                        city: profile?.city || shipping.city,
                        state: profile?.state || shipping.state,
                        postalCode: profile?.postalCode || shipping.postalCode,
                      });
                      setStep('checkout');
                    }}
                    className="w-full mt-3 py-3 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* Checkout Step */}
        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {!user && (
                <div className="p-4 bg-white border border-[#D6E0D5] space-y-2.5">
                  <p className="text-xs font-medium text-[#0D2B1B]">অর্ডার সেভ করতে সাইন ইন করুন</p>
                  <p className="text-xs text-[#495E51] leading-relaxed">
                    আপনার অর্ডারগুলো নিরাপদে অ্যাকাউন্টে সংরক্ষিত থাকবে এবং যেকোনো সময় ডেলিভারি স্ট্যাটাস ট্র্যাক করতে পারবেন।
                  </p>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="px-4 py-2 bg-brand-gradient bg-brand-gradient-hover text-white text-xs font-medium cursor-pointer"
                  >
                    Continue with Google
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#495E51] mb-1">Full Name</label>
                <input
                  required
                  maxLength={100}
                  value={shipping.name}
                  onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#495E51] mb-1">Mobile Number</label>
                <input
                  required
                  maxLength={20}
                  value={shipping.phone}
                  onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                  placeholder="১০ ডিজিটের মোবাইল নম্বর"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#495E51] mb-1">Street Address</label>
                <textarea
                  required
                  rows={2}
                  maxLength={240}
                  value={shipping.address}
                  onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                  placeholder="বাড়ি নম্বর, রাস্তা, এলাকা ও ল্যান্ডমার্ক"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#495E51] mb-1">City</label>
                  <input
                    required
                    maxLength={80}
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#495E51] mb-1">State</label>
                  <input
                    required
                    maxLength={80}
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#495E51] mb-1">PIN / Postal Code</label>
                <input
                  required
                  maxLength={20}
                  value={shipping.postalCode}
                  onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                />
              </div>

              <div className="pt-2">
                <label className="block text-xs font-medium text-[#495E51] mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`py-2.5 px-3 text-xs font-medium border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'COD'
                        ? 'border-[#0D4023] bg-white text-[#0D2B1B]'
                        : 'border-[#D6E0D5] text-[#495E51]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI_CARD')}
                    className={`py-2.5 px-3 text-xs font-medium border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'UPI_CARD'
                        ? 'border-[#0D4023] bg-white text-[#0D2B1B]'
                        : 'border-[#D6E0D5] text-[#495E51]'
                    }`}
                  >
                    UPI / Card on Delivery
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border-t border-[#D6E0D5] space-y-3">
              <div className="flex justify-between text-sm font-semibold text-[#0D2B1B] tabular-nums">
                <span>মোট অর্ডার মূল্য</span>
                <span>₹{grandTotal}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3 border border-[#D6E0D5] text-sm text-[#0D2B1B] hover:border-[#0D4023] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting || !user}
                  className="flex-1 py-3 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity disabled:opacity-45 cursor-pointer"
                >
                  {submitting ? 'অর্ডার হচ্ছে...' : `Confirm Order · ₹${grandTotal}`}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Confirmed Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="w-11 h-11 bg-brand-gradient text-white flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#495E51] mb-1">SONDORJO EXCLUSIVE STORE</p>
                <h3 className="font-serif text-3xl font-semibold text-[#0D2B1B] leading-tight">
                  Order {confirmedOrder.orderNumber} নিশ্চিত হয়েছে
                </h3>
                <p className="text-sm text-[#495E51] mt-2 leading-relaxed">
                  {confirmedOrder.shippingName}-এর জন্য পার্সেল প্রস্তুত করা হচ্ছে। আনুমানিক ২–৪ কার্যদিবসের মধ্যে পৌঁছে যাবে।
                </p>
              </div>

              <div className="bg-white border border-[#D6E0D5] p-4 text-sm space-y-2 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#495E51]">পেমেন্ট মাধ্যম</span>
                  <span className="text-[#0D2B1B]">
                    {confirmedOrder.paymentMethod === 'COD' ? 'Cash on Delivery' : 'UPI / Card on Delivery'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495E51]">প্রোডাক্ট ({confirmedOrder.itemCount}টি)</span>
                  <span className="text-[#0D2B1B]">₹{confirmedOrder.subtotal}</span>
                </div>
                {confirmedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#0D4023]">
                    <span>প্রোমো সাশ্রয়</span>
                    <span>−₹{confirmedOrder.discount}</span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-[#D6E0D5] font-semibold text-[#0D2B1B]">
                  <span>মোট প্রদেয়</span>
                  <span>₹{confirmedOrder.totalAmount}</span>
                </div>
              </div>

              <div className="text-xs text-[#495E51] leading-relaxed">
                <p className="font-medium text-[#0D2B1B] mb-0.5">ডেলিভারি ঠিকানা</p>
                <p>{confirmedOrder.shippingAddress}</p>
                <p>
                  {confirmedOrder.shippingCity}, {confirmedOrder.shippingState} — {confirmedOrder.shippingPostalCode}
                </p>
                <p>ফোন: {confirmedOrder.shippingPhone}</p>
              </div>
            </div>

            <div className="pt-6 space-y-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOrders();
                }}
                className="w-full py-3 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium cursor-pointer"
              >
                View Order History
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 border border-[#D6E0D5] text-sm text-[#0D2B1B] hover:border-[#0D4023] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
