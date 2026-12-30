import { useEffect, useState, type FormEvent } from 'react';
import { ChevronDown, ChevronUp, LogOut, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { OrderLineItem, Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface AccountDrawerProps {
  initialTab?: 'wishlist' | 'orders' | 'profile';
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function AccountDrawer({
  initialTab = 'wishlist',
  onClose,
  onSelectProduct,
}: AccountDrawerProps) {
  const {
    user,
    authLoading,
    profile,
    wishlistIds,
    orders,
    signInWithGoogle,
    signOutUser,
    addToBag,
    toggleWishlist,
    saveProfile,
    loadOrderItems,
    cancelOrder,
  } = useStore();

  const [tab, setTab] = useState<'wishlist' | 'orders' | 'profile'>(initialTab);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [orderItemsMap, setOrderItemsMap] = useState<Record<string, OrderLineItem[]>>({});
  const [saving, setSaving] = useState(false);

  const [formState, setFormState] = useState({
    displayName: profile?.displayName || '',
    phone: profile?.phone || '',
    address: profile?.address || '',
    city: profile?.city || '',
    state: profile?.state || '',
    postalCode: profile?.postalCode || '',
    eliteMember: Boolean(profile?.eliteMember),
  });

  useEffect(() => {
    setFormState({
      displayName: profile?.displayName || user?.displayName || '',
      phone: profile?.phone || '',
      address: profile?.address || '',
      city: profile?.city || '',
      state: profile?.state || '',
      postalCode: profile?.postalCode || '',
      eliteMember: Boolean(profile?.eliteMember),
    });
  }, [profile, user?.displayName]);

  const wishlistProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const handleToggleOrder = async (orderId: string) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null);
      return;
    }
    setExpandedOrderId(orderId);
    if (!orderItemsMap[orderId]) {
      const items = await loadOrderItems(orderId);
      setOrderItemsMap((prev) => ({ ...prev, [orderId]: items }));
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveProfile(formState);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0D2B1B]/50 backdrop-blur-[2px]">
      <div className="w-full max-w-md bg-[#FAFBF9] h-full flex flex-col border-l border-[#D6E0D5]">
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#D6E0D5] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0D2B1B]">
              {user ? profile?.displayName || user.displayName || 'My Account' : 'Your Account'}
            </h2>
            <p className="text-xs text-[#495E51] mt-0.5 truncate max-w-[260px]">
              {user ? user.email : 'উইশলিস্ট, ব্যাগ ও অর্ডার সিঙ্ক করতে সাইন ইন করুন'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account drawer"
            className="p-2 text-[#495E51] hover:text-[#0D2B1B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth Banner if signed out */}
        {!user && (
          <div className="px-6 py-4 bg-hero-mist border-b border-[#D6E0D5] flex items-center justify-between gap-3">
            <p className="text-xs text-[#2C4235]">
              যেকোনো ডিভাইসে আপনার ব্যাগ ও অর্ডার সংরক্ষিত রাখুন।
            </p>
            <button
              type="button"
              disabled={authLoading}
              onClick={() => void signInWithGoogle()}
              className="px-4 py-2 bg-brand-gradient bg-brand-gradient-hover text-white text-xs font-medium whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {authLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="px-6 bg-white border-b border-[#D6E0D5] flex gap-6">
          {([
            { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})` },
            { id: 'orders', label: `Orders (${orders.length})` },
            { id: 'profile', label: 'Profile' },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`py-3 text-xs font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                tab === t.id
                  ? 'border-[#0D4023] text-[#0D4023]'
                  : 'border-transparent text-[#495E51] hover:text-[#0D2B1B]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {tab === 'wishlist' && (
            <div className="space-y-4">
              {wishlistProducts.length === 0 ? (
                <p className="text-sm text-[#495E51] py-8 text-center leading-relaxed">
                  আপনার পছন্দের লিপস্টিক, সিরাম এবং পারফিউম দ্রুত খুঁজে পেতে এখানে সংরক্ষণ করুন।
                </p>
              ) : (
                wishlistProducts.map((product) => (
                  <div key={product.id} className="flex gap-4 pb-4 border-b border-[#D6E0D5]">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="w-20 h-20 bg-white border border-[#D6E0D5] shrink-0 overflow-hidden cursor-pointer"
                    >
                      <ProductVisual product={product} />
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.06em] text-[#495E51] truncate">
                        {product.brand}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(product);
                        }}
                        className="text-sm font-semibold text-[#0D2B1B] hover:text-[#0D4023] truncate block text-left cursor-pointer"
                      >
                        {product.title}
                      </button>
                      <p className="text-sm font-medium text-[#0D2B1B] tabular-nums mt-1">
                        ₹{product.price}
                        <span className="ml-2 text-xs text-[#495E51] line-through">
                          ₹{product.mrp}
                        </span>
                      </p>
                      <div className="flex items-center gap-3 mt-2.5">
                        <button
                          type="button"
                          onClick={() => void addToBag(product)}
                          className="text-xs font-medium text-[#0D4023] underline underline-offset-4 hover:text-[#558056] cursor-pointer"
                        >
                          Move to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => void toggleWishlist(product.id)}
                          aria-label={`Remove ${product.title} from wishlist`}
                          className="text-[#495E51] hover:text-[#558056] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'orders' && (
            <div className="space-y-4">
              {!user ? (
                <p className="text-sm text-[#495E51] py-8 text-center leading-relaxed">
                  আপনার পূর্ববর্তী অর্ডার দেখতে এবং ডেলিভারি ট্র্যাক করতে Google দিয়ে সাইন ইন করুন।
                </p>
              ) : orders.length === 0 ? (
                <p className="text-sm text-[#495E51] py-8 text-center">
                  আপনি এখনো কোনো অর্ডার করেননি।
                </p>
              ) : (
                orders.map((ord) => {
                  const isExpanded = expandedOrderId === ord.id;
                  const items = orderItemsMap[ord.id] || [];
                  return (
                    <div key={ord.id} className="bg-white border border-[#D6E0D5] p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#0D2B1B] tabular-nums">
                            {ord.orderNumber}
                          </p>
                          <p className="text-xs text-[#495E51]">
                            {ord.createdAtText} · {ord.status}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-[#0D2B1B] tabular-nums">
                          ₹{ord.totalAmount}
                        </p>
                      </div>
                      <p className="text-xs text-[#2C4235] line-clamp-2">{ord.itemsSummary}</p>

                      <div className="flex items-center justify-between pt-2 border-t border-[#D6E0D5]">
                        <button
                          type="button"
                          onClick={() => void handleToggleOrder(ord.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#0D4023] cursor-pointer"
                        >
                          {isExpanded ? 'Hide Details' : 'View Details'}
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                        {ord.status === 'Confirmed' && (
                          <button
                            type="button"
                            onClick={() => void cancelOrder(ord.id)}
                            className="text-xs text-[#558056] hover:underline cursor-pointer"
                          >
                            Cancel Order
                          </button>
                        )}
                      </div>

                      {isExpanded && (
                        <div className="pt-3 border-t border-[#D6E0D5] space-y-2 text-xs">
                          {items.length === 0 ? (
                            <p className="text-[#495E51]">তথ্য লোড হচ্ছে...</p>
                          ) : (
                            items.map((it) => (
                              <div key={it.id} className="flex justify-between gap-2 text-[#2C4235]">
                                <span className="truncate">
                                  {it.title}
                                  {it.shadeName ? ` (${it.shadeName})` : ''} × {it.quantity}
                                </span>
                                <span className="tabular-nums shrink-0">₹{it.unitPrice * it.quantity}</span>
                              </div>
                            ))
                          )}
                          <p className="text-[#495E51] pt-1">
                            ঠিকানা: {ord.shippingAddress}, {ord.shippingCity} ({ord.shippingPostalCode})
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'profile' && (
            <div>
              {!user ? (
                <p className="text-sm text-[#495E51] py-8 text-center leading-relaxed">
                  আপনার ঠিকানা সংরক্ষণ করতে এবং SONDORJO Special Offer সুবিধা চালু করতে Google দিয়ে সাইন ইন করুন।
                </p>
              ) : (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="bg-white border border-[#D6E0D5] p-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0D2B1B]">SONDORJO Special Offer</p>
                      <p className="text-xs text-[#495E51] mt-0.5 leading-relaxed">
                        প্রতিটি অর্ডারে ফ্রি এক্সপ্রেস ডেলিভারি এবং স্পেশাল অফারে অগ্রাধিকার সুবিধা।
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFormState((s) => ({ ...s, eliteMember: !s.eliteMember }))
                      }
                      className={`px-3 py-1.5 text-xs font-medium border whitespace-nowrap cursor-pointer ${
                        formState.eliteMember
                          ? 'bg-brand-gradient border-transparent text-white'
                          : 'border-[#0D4023] text-[#0D4023]'
                      }`}
                    >
                      {formState.eliteMember ? 'Active' : 'Activate'}
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#495E51] mb-1">Full Name</label>
                    <input
                      maxLength={100}
                      value={formState.displayName}
                      onChange={(e) => setFormState({ ...formState, displayName: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#495E51] mb-1">Phone</label>
                    <input
                      maxLength={20}
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#495E51] mb-1">Saved Address</label>
                    <textarea
                      rows={2}
                      maxLength={240}
                      value={formState.address}
                      onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023] resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#495E51] mb-1">City</label>
                      <input
                        maxLength={80}
                        value={formState.city}
                        onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#495E51] mb-1">State</label>
                      <input
                        maxLength={80}
                        value={formState.state}
                        onChange={(e) => setFormState({ ...formState, state: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#495E51] mb-1">Postal Code</label>
                    <input
                      maxLength={20}
                      value={formState.postalCode}
                      onChange={(e) => setFormState({ ...formState, postalCode: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D6E0D5] focus:outline-none focus:border-[#0D4023]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full py-2.5 bg-brand-gradient bg-brand-gradient-hover text-white text-sm font-medium transition-opacity disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? 'সেভ হচ্ছে...' : 'Save Profile'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer sign out */}
        {user && (
          <div className="px-6 py-4 bg-white border-t border-[#D6E0D5]">
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#495E51] hover:text-[#0D2B1B] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
