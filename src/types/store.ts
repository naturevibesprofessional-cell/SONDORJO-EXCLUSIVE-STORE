export type CategoryId = 'all' | 'makeup' | 'skincare' | 'haircare' | 'fragrance' | 'men';

export type OfferFilter = 'all' | 'exclusive' | 'bestseller' | 'new' | 'under499' | 'combo';

export type SortOption = 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'discount';

export interface ProductShade {
  name: string;
  hex: string;
  finish?: 'Matte' | 'Satin' | 'Gloss' | 'Sheer';
}

export type PackagingShape = 'lipstick' | 'dropper' | 'jar' | 'bottle' | 'compact' | 'perfume' | 'tube' | 'oil';

export interface Product {
  id: string;
  slug: string;
  brand: string;
  title: string;
  category: Exclude<CategoryId, 'all'>;
  subCategory: string;
  price: number;
  mrp: number;
  volume: string;
  rating: number;
  reviewCount: number;
  description: string;
  keyIngredients: string[];
  howToUse: string;
  benefits: string[];
  isExclusive?: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  isComboEligible?: boolean;
  isSpecialPartner?: boolean;
  externalUrl?: string;
  tryOnType?: 'lip' | 'blush';
  imageUrl?: string;
  packaging: PackagingShape;
  accentTone: string;
  wellTone: string;
  shades?: ProductShade[];
  stock: number;
}

export interface CategoryMeta {
  id: Exclude<CategoryId, 'all'>;
  label: string;
  shortDesc: string;
  imageUrl: string;
  countLabel: string;
}

export interface CartItem {
  id: string;
  productId: string;
  title: string;
  brand: string;
  shadeName?: string;
  shadeHex?: string;
  unitPrice: number;
  mrp: number;
  quantity: number;
  isCombo: boolean;
  comboSummary?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  status: 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: 'COD' | 'UPI_CARD';
  subtotal: number;
  discount: number;
  shippingFee: number;
  totalAmount: number;
  promoCode?: string;
  shippingName: string;
  shippingPhone: string;
  shippingAddress: string;
  shippingCity: string;
  shippingState: string;
  shippingPostalCode: string;
  itemCount: number;
  itemsSummary: string;
  createdAtText: string;
  items?: OrderLineItem[];
}

export interface OrderLineItem {
  id: string;
  productId: string;
  title: string;
  brand: string;
  shadeName?: string;
  unitPrice: number;
  quantity: number;
  isCombo: boolean;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  eliteMember: boolean;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorId: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  verifiedShade?: string;
  createdAtText: string;
}
