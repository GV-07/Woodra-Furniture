export type CategoryKey =
  | 'All'
  | 'Living Room Furniture'
  | 'Bed Room Furniture'
  | 'Office Room Furniture'
  | 'Study Room Furniture'
  | 'Mattress & Bedding'
  | 'Kitchen & Dining Room'
  | 'Utilities & Home Organizers';

export type MaterialType =
  | 'Wood'
  | 'Leather & Fabric'
  | 'Steel & Metal'
  | 'Plastic & Fiber';

export type IllustrationKind =
  | 'vaigai-sofa'
  | 'madurai-l-sofa'
  | 'chettinad-king-cot'
  | 'aruvi-queen-bed'
  | 'kaveri-dining-set'
  | 'palani-dining-table'
  | 'meenakshi-office-chair'
  | 'teppakulam-study-desk'
  | 'nila-sliding-wardrobe'
  | 'kodaikanal-rattan-chair'
  | 'marudham-tv-unit'
  | 'podhigai-pooja-mandapam'
  | 'teak-shoe-rack'
  | 'bespoke-custom';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryKey, 'All'>;
  categoryStripKey: string;
  material: MaterialType;
  rating: number;
  reviewCount: number;
  price: number;
  mrp: number;
  dimensionsFt: string;
  lengthFt: number;
  widthFt: number;
  highlightTag: string;
  isCustomizable: boolean;
  deliveryLabel: string;
  shortDesc: string;
  imageUrl?: string;
  imagePositionClass?: string;
  imageFilterClass?: string;
  illustration: IllustrationKind;
  hasUpholstery: boolean;
  popularityRank: number;
}

export interface CategoryStripItem {
  key: string;
  label: string;
  subtitle: string;
  categoryFilter: CategoryKey;
  searchHint?: string;
  imageUrl: string;
  imagePositionClass?: string;
  imageFilterClass?: string;
}

export interface DesignStyleOption {
  id: string;
  label: string;
  description: string;
  priceDelta: number;
}

export interface WoodFinishOption {
  id: string;
  name: string;
  woodOrigin: string;
  hex: string;
  grainHex: string;
  priceDelta: number;
}

export interface UpholsteryOption {
  id: string;
  name: string;
  fabricType: string;
  hex: string;
  weaveHex: string;
  priceDelta: number;
}

export type SizeTierId = 'standard' | 'compact' | 'king' | 'custom';

export interface SizeOption {
  id: SizeTierId;
  label: string;
  detail: string;
  multiplier: number;
}

export interface AddOnOption {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface CustomizationConfig {
  baseProductId: string;
  designStyleId: string;
  woodFinishId: string;
  upholsteryId: string;
  sizeTierId: SizeTierId;
  customLengthFt: number;
  customWidthFt: number;
  addOnIds: string[];
  styleNotes: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  category: string;
  material: string;
  unitPrice: number;
  mrp: number;
  quantity: number;
  imageUrl?: string;
  illustration: IllustrationKind;
  isCustomized: boolean;
  customizationSummary?: {
    designStyle: string;
    woodFinish: string;
    woodHex: string;
    upholstery?: string;
    upholsteryHex?: string;
    dimensions: string;
    addOns: string[];
    styleNotes?: string;
  };
}

export interface PincodeEstimate {
  pincode: string;
  areaName?: string;
  distanceKm?: number;
  zoneLabel: string;
  deliveryWindow: string;
  assemblyInfo: string;
  shippingFee: number;
  isMaduraiLocal: boolean;
}

export interface ShowroomBooking {
  bookingId: string;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  interest: string;
}

export interface DeliveryFeeBreakdown {
  locationQuery: string;
  matchedPlace: string;
  distanceKm: number;
  freeKmLimit: number;
  chargeableKm: number;
  ratePerKm: number;
  deliveryFee: number;
  tierLabel: string;
  isKnownLocation: boolean;
  hasLocation: boolean;
}

export interface OrderReceipt {
  orderId: string;
  placedAt: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  deliveryLocation?: string;
  deliveryDistanceKm?: number;
  deliveryFee: number;
  paymentMethod: 'emi' | 'cod' | 'upi';
  emiMonths?: number;
  monthlyEmi?: number;
  promoCode?: string;
  discountAmount: number;
  subtotal: number;
  totalPayable: number;
  estimatedDelivery: string;
  items: CartItem[];
}
