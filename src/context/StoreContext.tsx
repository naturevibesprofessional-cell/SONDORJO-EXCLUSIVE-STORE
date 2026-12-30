import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { COMBO_PRICE, PROMO_CODES } from '../data/catalog';
import type {
  CartItem,
  OrderLineItem,
  OrderRecord,
  Product,
  ProductReview,
  UserProfile,
} from '../types/store';

const GUEST_CART_KEY = 'sondorjo_guest_cart_v1';
const GUEST_WISHLIST_KEY = 'sondorjo_guest_wishlist_v1';

export interface ShippingFormInput {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
}

interface StoreContextValue {
  user: User | null;
  authReady: boolean;
  authLoading: boolean;
  profile: UserProfile | null;
  cart: CartItem[];
  wishlistIds: string[];
  orders: OrderRecord[];
  cartCount: number;
  subtotal: number;
  mrpTotal: number;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  addToBag: (product: Product, options?: { shadeName?: string; shadeHex?: string; quantity?: number }) => Promise<void>;
  addComboToBag: (items: Product[]) => Promise<void>;
  updateCartQuantity: (itemId: string, nextQty: number) => Promise<void>;
  removeFromBag: (itemId: string) => Promise<void>;
  toggleWishlist: (productId: string) => Promise<void>;
  saveProfile: (input: Partial<Omit<UserProfile, 'uid' | 'email'>>) => Promise<void>;
  placeOrder: (
    shipping: ShippingFormInput,
    paymentMethod: 'COD' | 'UPI_CARD',
    promoCode?: string
  ) => Promise<OrderRecord>;
  loadOrderItems: (orderId: string) => Promise<OrderLineItem[]>;
  cancelOrder: (orderId: string) => Promise<void>;
  fetchProductReviews: (productId: string) => Promise<ProductReview[]>;
  submitProductReview: (input: {
    productId: string;
    rating: number;
    title: string;
    comment: string;
    verifiedShade?: string;
  }) => Promise<void>;
  deleteProductReview: (reviewId: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
}

function formatDate(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }
  return 'Just now';
}

function readGuestCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readGuestWishlist(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => readGuestCart());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => readGuestWishlist());
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (user) return;
    try {
      localStorage.setItem(GUEST_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart, user]);

  useEffect(() => {
    if (user) return;
    try {
      localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds, user]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setProfile(null);
        setOrders([]);
        setCart(readGuestCart());
        setWishlistIds(readGuestWishlist());
      }
    });
    return unsubscribe;
  }, []);

  // Ensure user profile exists and load private profile when signed in
  useEffect(() => {
    if (!authReady || !user) return;
    const uid = user.uid;
    const profilePath = `users/${uid}/private/profile`;
    const profileRef = doc(db, 'users', uid, 'private', 'profile');
    let active = true;

    async function ensureProfile() {
      try {
        const snap = await getDoc(profileRef);
        if (!active) return;
        if (snap.exists()) {
          const data = snap.data();
          setProfile({
            uid,
            displayName: String(data.displayName || user?.displayName || 'Customer'),
            email: String(data.email || user?.email || ''),
            phone: String(data.phone || ''),
            address: String(data.address || ''),
            city: String(data.city || ''),
            state: String(data.state || ''),
            postalCode: String(data.postalCode || ''),
            eliteMember: Boolean(data.eliteMember),
          });
        } else if (user?.emailVerified && user.email) {
          const newProfile = {
            uid,
            displayName: (user.displayName || user.email.split('@')[0] || 'Customer').slice(0, 100),
            email: user.email.slice(0, 180),
            phone: '',
            address: '',
            city: '',
            state: '',
            postalCode: '',
            eliteMember: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(profileRef, newProfile);
          if (!active) return;
          setProfile({
            uid,
            displayName: newProfile.displayName,
            email: newProfile.email,
            phone: '',
            address: '',
            city: '',
            state: '',
            postalCode: '',
            eliteMember: false,
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, profilePath);
      }
    }

    void ensureProfile();
    return () => {
      active = false;
    };
  }, [authReady, user]);

  // Real-time cart sync (owner-scoped, bounded limit)
  useEffect(() => {
    if (!authReady || !user) return;
    const uid = user.uid;
    const cartPath = `users/${uid}/cart`;
    const q = query(
      collection(db, 'users', uid, 'cart'),
      where('userId', '==', uid),
      limit(50)
    );
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const items: CartItem[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            productId: String(d.productId),
            title: String(d.title),
            brand: String(d.brand),
            shadeName: d.shadeName ? String(d.shadeName) : undefined,
            shadeHex: d.shadeHex ? String(d.shadeHex) : undefined,
            unitPrice: Number(d.unitPrice || 0),
            mrp: Number(d.mrp || 0),
            quantity: Number(d.quantity || 1),
            isCombo: Boolean(d.isCombo),
            comboSummary: d.comboSummary ? String(d.comboSummary) : undefined,
          };
        });
        setCart(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, cartPath);
      }
    );
    return unsubscribe;
  }, [authReady, user]);

  // Real-time wishlist sync (owner-scoped, bounded limit)
  useEffect(() => {
    if (!authReady || !user) return;
    const uid = user.uid;
    const wishPath = `users/${uid}/wishlist`;
    const q = query(
      collection(db, 'users', uid, 'wishlist'),
      where('userId', '==', uid),
      limit(100)
    );
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        setWishlistIds(snap.docs.map((d) => String(d.data().productId || d.id)));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, wishPath);
      }
    );
    return unsubscribe;
  }, [authReady, user]);

  // Real-time orders sync (owner-scoped, bounded limit)
  useEffect(() => {
    if (!authReady || !user) return;
    const uid = user.uid;
    const ordersPath = `users/${uid}/orders`;
    const q = query(
      collection(db, 'users', uid, 'orders'),
      where('userId', '==', uid),
      limit(25)
    );
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list: OrderRecord[] = snap.docs
          .map((docSnap) => {
            const d = docSnap.data();
            const createdMs = d.createdAt instanceof Timestamp ? d.createdAt.toMillis() : 0;
            return {
              id: docSnap.id,
              orderNumber: String(d.orderNumber || docSnap.id),
              status: d.status as OrderRecord['status'],
              paymentMethod: d.paymentMethod as OrderRecord['paymentMethod'],
              subtotal: Number(d.subtotal || 0),
              discount: Number(d.discount || 0),
              shippingFee: Number(d.shippingFee || 0),
              totalAmount: Number(d.totalAmount || 0),
              promoCode: d.promoCode ? String(d.promoCode) : undefined,
              shippingName: String(d.shippingName || ''),
              shippingPhone: String(d.shippingPhone || ''),
              shippingAddress: String(d.shippingAddress || ''),
              shippingCity: String(d.shippingCity || ''),
              shippingState: String(d.shippingState || ''),
              shippingPostalCode: String(d.shippingPostalCode || ''),
              itemCount: Number(d.itemCount || 1),
              itemsSummary: String(d.itemsSummary || ''),
              createdAtText: formatDate(d.createdAt),
              _sort: createdMs,
            };
          })
          .sort((a, b) => b._sort - a._sort)
          .map(({ _sort: _unused, ...rest }) => rest);
        setOrders(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, ordersPath);
      }
    );
    return unsubscribe;
  }, [authReady, user]);

  const signInWithGoogle = useCallback(async () => {
    setAuthLoading(true);
    try {
      const guestCartSnapshot = readGuestCart();
      const guestWishSnapshot = readGuestWishlist();
      const result = await signInWithPopup(auth, googleProvider);
      const signedInUser = result.user;

      if (signedInUser.emailVerified && (guestCartSnapshot.length > 0 || guestWishSnapshot.length > 0)) {
        const uid = signedInUser.uid;
        const [existingCartSnap, existingWishSnap] = await Promise.all([
          getDocs(query(collection(db, 'users', uid, 'cart'), where('userId', '==', uid), limit(50))),
          getDocs(query(collection(db, 'users', uid, 'wishlist'), where('userId', '==', uid), limit(100))),
        ]);
        const existingCartIds = new Set(existingCartSnap.docs.map((d) => d.id));
        const existingWishIds = new Set(existingWishSnap.docs.map((d) => d.id));
        const batch = writeBatch(db);
        let writeCount = 0;

        guestCartSnapshot.slice(0, 10).forEach((item) => {
          const itemKey = sanitizeId(item.id);
          if (existingCartIds.has(itemKey)) return;
          const itemRef = doc(db, 'users', uid, 'cart', itemKey);
          const payload: Record<string, unknown> = {
            userId: uid,
            productId: sanitizeId(item.productId),
            title: item.title.slice(0, 140),
            brand: item.brand.slice(0, 80),
            unitPrice: Math.max(0, Number(item.unitPrice)),
            mrp: Math.max(0, Number(item.mrp)),
            quantity: Math.min(20, Math.max(1, Math.round(item.quantity))),
            isCombo: Boolean(item.isCombo),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (item.shadeName) payload.shadeName = item.shadeName.slice(0, 80);
          if (item.shadeHex) payload.shadeHex = item.shadeHex.slice(0, 16);
          if (item.comboSummary) payload.comboSummary = item.comboSummary.slice(0, 280);
          batch.set(itemRef, payload);
          writeCount += 1;
        });

        guestWishSnapshot.slice(0, 20).forEach((pid) => {
          const safePid = sanitizeId(pid);
          if (existingWishIds.has(safePid)) return;
          const wishRef = doc(db, 'users', uid, 'wishlist', safePid);
          batch.set(wishRef, {
            userId: uid,
            productId: safePid,
            addedAt: serverTimestamp(),
          });
          writeCount += 1;
        });

        if (writeCount > 0) {
          await batch.commit();
        }
        localStorage.removeItem(GUEST_CART_KEY);
        localStorage.removeItem(GUEST_WISHLIST_KEY);
      }
      showToast(`Welcome, ${signedInUser.displayName || 'Customer'}`);
    } catch (error) {
      console.error('Sign in failed:', error);
      showToast('Sign-in was cancelled. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  }, [showToast]);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    showToast('Signed out of your account');
  }, [showToast]);

  const addToBag = useCallback(
    async (
      product: Product,
      options?: { shadeName?: string; shadeHex?: string; quantity?: number }
    ) => {
      const shadeName = options?.shadeName || product.shades?.[0]?.name;
      const shadeHex = options?.shadeHex || product.shades?.[0]?.hex;
      const qtyToAdd = Math.min(20, Math.max(1, Math.round(options?.quantity || 1)));
      const itemKey = sanitizeId(
        shadeName ? `${product.id}_${shadeName.toLowerCase().replace(/\s+/g, '-')}` : product.id
      );

      if (!user) {
        setCart((prev) => {
          const existing = prev.find((c) => c.id === itemKey);
          if (existing) {
            return prev.map((c) =>
              c.id === itemKey ? { ...c, quantity: Math.min(20, c.quantity + qtyToAdd) } : c
            );
          }
          return [
            ...prev,
            {
              id: itemKey,
              productId: product.id,
              title: product.title,
              brand: product.brand,
              shadeName,
              shadeHex,
              unitPrice: product.price,
              mrp: product.mrp,
              quantity: qtyToAdd,
              isCombo: false,
            },
          ];
        });
        showToast(`Added ${product.title} to your bag`);
        return;
      }

      const itemPath = `users/${user.uid}/cart/${itemKey}`;
      const itemRef = doc(db, 'users', user.uid, 'cart', itemKey);
      try {
        const existing = cart.find((c) => c.id === itemKey);
        if (existing) {
          await updateDoc(itemRef, {
            quantity: Math.min(20, existing.quantity + qtyToAdd),
            updatedAt: serverTimestamp(),
          });
        } else {
          const payload: Record<string, unknown> = {
            userId: user.uid,
            productId: sanitizeId(product.id),
            title: product.title.slice(0, 140),
            brand: product.brand.slice(0, 80),
            unitPrice: product.price,
            mrp: product.mrp,
            quantity: qtyToAdd,
            isCombo: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (shadeName) payload.shadeName = shadeName.slice(0, 80);
          if (shadeHex) payload.shadeHex = shadeHex.slice(0, 16);
          await setDoc(itemRef, payload);
        }
        showToast(`Added ${product.title} to your bag`);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, itemPath);
      }
    },
    [cart, showToast, user]
  );

  const addComboToBag = useCallback(
    async (items: Product[]) => {
      if (items.length !== 3) return;
      const comboId = sanitizeId(`combo_${Date.now().toString(36)}`);
      const totalMrp = items.reduce((sum, item) => sum + item.mrp, 0);
      const summary = items.map((i) => i.title).join(' + ').slice(0, 280);

      if (!user) {
        setCart((prev) => [
          ...prev,
          {
            id: comboId,
            productId: 'sondorjo-combo-3',
            title: 'Any 3 Beauty Essentials Combo',
            brand: 'Sondorjo Value Edit',
            unitPrice: COMBO_PRICE,
            mrp: totalMrp,
            quantity: 1,
            isCombo: true,
            comboSummary: summary,
          },
        ]);
        showToast('Added 3-item combo (₹999) to your bag');
        return;
      }

      const itemPath = `users/${user.uid}/cart/${comboId}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'cart', comboId), {
          userId: user.uid,
          productId: 'sondorjo-combo-3',
          title: 'Any 3 Beauty Essentials Combo',
          brand: 'Sondorjo Value Edit',
          unitPrice: COMBO_PRICE,
          mrp: totalMrp,
          quantity: 1,
          isCombo: true,
          comboSummary: summary,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showToast('Added 3-item combo (₹999) to your bag');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, itemPath);
      }
    },
    [showToast, user]
  );

  const updateCartQuantity = useCallback(
    async (itemId: string, nextQty: number) => {
      const clamped = Math.round(nextQty);
      if (clamped <= 0) {
        if (!user) {
          setCart((prev) => prev.filter((c) => c.id !== itemId));
          return;
        }
        const delPath = `users/${user.uid}/cart/${itemId}`;
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'cart', sanitizeId(itemId)));
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, delPath);
        }
        return;
      }
      const safeQty = Math.min(20, clamped);
      if (!user) {
        setCart((prev) => prev.map((c) => (c.id === itemId ? { ...c, quantity: safeQty } : c)));
        return;
      }
      const updPath = `users/${user.uid}/cart/${itemId}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'cart', sanitizeId(itemId)), {
          quantity: safeQty,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, updPath);
      }
    },
    [user]
  );

  const removeFromBag = useCallback(
    async (itemId: string) => {
      if (!user) {
        setCart((prev) => prev.filter((c) => c.id !== itemId));
        showToast('Removed item from bag');
        return;
      }
      const delPath = `users/${user.uid}/cart/${itemId}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'cart', sanitizeId(itemId)));
        showToast('Removed item from bag');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, delPath);
      }
    },
    [showToast, user]
  );

  const toggleWishlist = useCallback(
    async (productId: string) => {
      const safePid = sanitizeId(productId);
      const exists = wishlistIds.includes(safePid);

      if (!user) {
        setWishlistIds((prev) =>
          exists ? prev.filter((id) => id !== safePid) : [...prev, safePid]
        );
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
        return;
      }

      const wishPath = `users/${user.uid}/wishlist/${safePid}`;
      try {
        if (exists) {
          await deleteDoc(doc(db, 'users', user.uid, 'wishlist', safePid));
          showToast('Removed from wishlist');
        } else {
          await setDoc(doc(db, 'users', user.uid, 'wishlist', safePid), {
            userId: user.uid,
            productId: safePid,
            addedAt: serverTimestamp(),
          });
          showToast('Saved to wishlist');
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, wishPath);
      }
    },
    [showToast, user, wishlistIds]
  );

  const saveProfile = useCallback(
    async (input: Partial<Omit<UserProfile, 'uid' | 'email'>>) => {
      if (!user) return;
      const profilePath = `users/${user.uid}/private/profile`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'private', 'profile'), {
          displayName: (input.displayName ?? profile?.displayName ?? user.displayName ?? 'Customer').slice(0, 100),
          phone: (input.phone ?? profile?.phone ?? '').slice(0, 20),
          address: (input.address ?? profile?.address ?? '').slice(0, 240),
          city: (input.city ?? profile?.city ?? '').slice(0, 80),
          state: (input.state ?? profile?.state ?? '').slice(0, 80),
          postalCode: (input.postalCode ?? profile?.postalCode ?? '').slice(0, 20),
          eliteMember: Boolean(input.eliteMember ?? profile?.eliteMember ?? false),
          updatedAt: serverTimestamp(),
        });
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                ...input,
              }
            : null
        );
        showToast('Account profile updated');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, profilePath);
      }
    },
    [profile, showToast, user]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );
  const mrpTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0),
    [cart]
  );
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const placeOrder = useCallback(
    async (
      shipping: ShippingFormInput,
      paymentMethod: 'COD' | 'UPI_CARD',
      promoCode?: string
    ): Promise<OrderRecord> => {
      if (!user) {
        throw new Error('Please sign in with Google to place your order.');
      }
      if (cart.length === 0) {
        throw new Error('Your shopping bag is empty.');
      }

      const normalizedCode = (promoCode || '').trim().toUpperCase();
      const promo = normalizedCode ? PROMO_CODES[normalizedCode] : undefined;
      let discount = 0;
      if (promo && subtotal >= promo.minCart) {
        discount =
          promo.type === 'percent'
            ? Math.round((subtotal * promo.value) / 100)
            : promo.value;
      }
      const shippingFee = profile?.eliteMember || subtotal >= 499 ? 0 : 49;
      const totalAmount = Math.max(0, subtotal - discount + shippingFee);
      const orderId = sanitizeId(`ord_${Date.now().toString(36)}`);
      const orderNumber = `SND-${Math.floor(100000 + Math.random() * 900000)}`;
      const itemsSummary = cart
        .map((c) => `${c.title} x${c.quantity}`)
        .join(', ')
        .slice(0, 300);

      const batch = writeBatch(db);
      const orderRef = doc(db, 'users', user.uid, 'orders', orderId);
      const orderPayload: Record<string, unknown> = {
        userId: user.uid,
        orderNumber,
        status: 'Confirmed',
        paymentMethod,
        subtotal,
        discount,
        shippingFee,
        totalAmount,
        shippingName: shipping.name.trim().slice(0, 100),
        shippingPhone: shipping.phone.trim().slice(0, 20),
        shippingAddress: shipping.address.trim().slice(0, 240),
        shippingCity: shipping.city.trim().slice(0, 80),
        shippingState: shipping.state.trim().slice(0, 80),
        shippingPostalCode: shipping.postalCode.trim().slice(0, 20),
        itemCount: cartCount,
        itemsSummary,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (promo && discount > 0) {
        orderPayload.promoCode = normalizedCode.slice(0, 32);
      }
      batch.set(orderRef, orderPayload);

      cart.forEach((item, idx) => {
        const lineRef = doc(db, 'users', user.uid, 'orders', orderId, 'items', sanitizeId(`item_${idx}_${item.productId}`));
        const linePayload: Record<string, unknown> = {
          userId: user.uid,
          productId: sanitizeId(item.productId),
          title: item.title.slice(0, 140),
          brand: item.brand.slice(0, 80),
          unitPrice: item.unitPrice,
          quantity: item.quantity,
          isCombo: Boolean(item.isCombo),
          createdAt: serverTimestamp(),
        };
        if (item.shadeName) linePayload.shadeName = item.shadeName.slice(0, 80);
        batch.set(lineRef, linePayload);
      });

      // Clear bag atomically
      cart.forEach((item) => {
        batch.delete(doc(db, 'users', user.uid, 'cart', sanitizeId(item.id)));
      });

      try {
        await batch.commit();
        showToast(`Order ${orderNumber} confirmed`);
        return {
          id: orderId,
          orderNumber,
          status: 'Confirmed',
          paymentMethod,
          subtotal,
          discount,
          shippingFee,
          totalAmount,
          promoCode: promo && discount > 0 ? normalizedCode : undefined,
          shippingName: shipping.name.trim(),
          shippingPhone: shipping.phone.trim(),
          shippingAddress: shipping.address.trim(),
          shippingCity: shipping.city.trim(),
          shippingState: shipping.state.trim(),
          shippingPostalCode: shipping.postalCode.trim(),
          itemCount: cartCount,
          itemsSummary,
          createdAtText: 'Just now',
          items: cart.map((c, idx) => ({
            id: `item_${idx}`,
            productId: c.productId,
            title: c.title,
            brand: c.brand,
            shadeName: c.shadeName,
            unitPrice: c.unitPrice,
            quantity: c.quantity,
            isCombo: c.isCombo,
          })),
        };
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/orders/${orderId}`);
      }
    },
    [cart, cartCount, profile?.eliteMember, showToast, subtotal, user]
  );

  const loadOrderItems = useCallback(
    async (orderId: string): Promise<OrderLineItem[]> => {
      if (!user) return [];
      const itemsPath = `users/${user.uid}/orders/${orderId}/items`;
      try {
        const q = query(
          collection(db, 'users', user.uid, 'orders', sanitizeId(orderId), 'items'),
          where('userId', '==', user.uid),
          limit(50)
        );
        const snap = await getDocs(q);
        return snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            productId: String(d.productId),
            title: String(d.title),
            brand: String(d.brand),
            shadeName: d.shadeName ? String(d.shadeName) : undefined,
            unitPrice: Number(d.unitPrice || 0),
            quantity: Number(d.quantity || 1),
            isCombo: Boolean(d.isCombo),
          };
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, itemsPath);
      }
    },
    [user]
  );

  const cancelOrder = useCallback(
    async (orderId: string) => {
      if (!user) return;
      const orderPath = `users/${user.uid}/orders/${orderId}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'orders', sanitizeId(orderId)), {
          status: 'Cancelled',
          updatedAt: serverTimestamp(),
        });
        showToast('Order cancelled');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, orderPath);
      }
    },
    [showToast, user]
  );

  const fetchProductReviews = useCallback(async (productId: string): Promise<ProductReview[]> => {
    const safePid = sanitizeId(productId);
    try {
      const q = query(
        collection(db, 'reviews'),
        where('productId', '==', safePid),
        limit(30)
      );
      const snap = await getDocs(q);
      return snap.docs
        .map((docSnap) => {
          const d = docSnap.data();
          const ts = d.createdAt instanceof Timestamp ? d.createdAt.toMillis() : 0;
          return {
            id: docSnap.id,
            productId: String(d.productId),
            authorId: String(d.authorId),
            authorName: String(d.authorName),
            rating: Number(d.rating || 5),
            title: String(d.title),
            comment: String(d.comment),
            verifiedShade: d.verifiedShade ? String(d.verifiedShade) : undefined,
            createdAtText: formatDate(d.createdAt),
            _sort: ts,
          };
        })
        .sort((a, b) => b._sort - a._sort)
        .map(({ _sort: _unused, ...rest }) => rest);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'reviews');
    }
  }, []);

  const submitProductReview = useCallback(
    async (input: {
      productId: string;
      rating: number;
      title: string;
      comment: string;
      verifiedShade?: string;
    }) => {
      if (!user) {
        throw new Error('Please sign in to post a review.');
      }
      const reviewId = sanitizeId(`rev_${input.productId}_${Date.now().toString(36)}`);
      const payload: Record<string, unknown> = {
        productId: sanitizeId(input.productId),
        authorId: user.uid,
        authorName: (profile?.displayName || user.displayName || 'Verified Shopper').slice(0, 80),
        rating: Math.min(5, Math.max(1, Math.round(input.rating))),
        title: input.title.trim().slice(0, 100),
        comment: input.comment.trim().slice(0, 800),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (input.verifiedShade) {
        payload.verifiedShade = input.verifiedShade.slice(0, 80);
      }
      try {
        await setDoc(doc(db, 'reviews', reviewId), payload);
        showToast('Thank you for your review');
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `reviews/${reviewId}`);
      }
    },
    [profile?.displayName, showToast, user]
  );

  const deleteProductReview = useCallback(
    async (reviewId: string) => {
      if (!user) return;
      const safeId = sanitizeId(reviewId);
      try {
        await deleteDoc(doc(db, 'reviews', safeId));
        showToast('Review deleted');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `reviews/${safeId}`);
      }
    },
    [showToast, user]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      user,
      authReady,
      authLoading,
      profile,
      cart,
      wishlistIds,
      orders,
      cartCount,
      subtotal,
      mrpTotal,
      toastMessage,
      showToast,
      signInWithGoogle,
      signOutUser,
      addToBag,
      addComboToBag,
      updateCartQuantity,
      removeFromBag,
      toggleWishlist,
      saveProfile,
      placeOrder,
      loadOrderItems,
      cancelOrder,
      fetchProductReviews,
      submitProductReview,
      deleteProductReview,
    }),
    [
      addComboToBag,
      addToBag,
      authLoading,
      authReady,
      cancelOrder,
      cart,
      cartCount,
      deleteProductReview,
      fetchProductReviews,
      loadOrderItems,
      mrpTotal,
      orders,
      placeOrder,
      profile,
      removeFromBag,
      saveProfile,
      showToast,
      signInWithGoogle,
      signOutUser,
      submitProductReview,
      subtotal,
      toastMessage,
      toggleWishlist,
      updateCartQuantity,
      user,
      wishlistIds,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
