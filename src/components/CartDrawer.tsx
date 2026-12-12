import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  MapPin,
  Minus,
  Navigation,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  SHOWROOM_SHORT,
  calculateDeliveryFee,
  estimateDistanceFromShop,
  estimatePincodeDelivery,
  formatINR,
} from '../data/catalog';
import { CartItem, OrderReceipt } from '../types/furniture';
import { FurnitureVisual } from './FurnitureVisual';

interface CartDrawerProps {
  open: boolean;
  initialStep?: 'cart' | 'checkout';
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

const FREE_DELIVERY_THRESHOLD = 15000;
const STORE_DEFAULT_LOCATION = SHOWROOM_SHORT;

const QUICK_LOCATIONS = [
  'Anna Nagar, Madurai',
  'Kalavasal, Madurai',
  'Thiruparankundram',
  'Thirumangalam',
  'Dindigul',
];

function calculateDistanceFromStore(userLocation: string) {
  const query = userLocation.trim() || STORE_DEFAULT_LOCATION;
  const result = estimateDistanceFromShop(query);
  const isStoreDefault = !userLocation.trim();
  return {
    ...result,
    distanceKm: isStoreDefault ? 0 : result.distanceKm,
    isStoreDefault,
  };
}

export function CartDrawer({
  open,
  initialStep = 'cart',
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>(initialStep);

  useEffect(() => {
    if (open) {
      setStep(initialStep);
    }
  }, [open, initialStep]);

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');

  // Checkout state
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Madurai');
  const [pincode, setPincode] = useState('625020');
  const [paymentMethod, setPaymentMethod] = useState<'emi' | 'cod' | 'upi'>('emi');
  const [emiMonths, setEmiMonths] = useState<3 | 6 | 9 | 12>(6);
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discountAmount = appliedPromo === 'VISIONORA' ? Math.round(subtotal * 0.1) : 0;

  const activeLocationQuery =
    step === 'checkout'
      ? [address, city, pincode].filter((part) => part.trim().length > 0).join(', ')
      : deliveryLocation;

  const storeDistance = calculateDistanceFromStore(activeLocationQuery);
  const deliveryInfo = calculateDeliveryFee(subtotal, activeLocationQuery);
  const deliveryFee = deliveryInfo.deliveryFee;

  const totalPayable = Math.max(0, subtotal - discountAmount) + deliveryFee;
  const progressPct = Math.min(100, Math.round((subtotal / (FREE_DELIVERY_THRESHOLD + 1)) * 100));
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD + 1 - subtotal);
  const monthlyEmi = Math.round(totalPayable / emiMonths);
  const pincodeCheck = estimatePincodeDelivery(pincode);

  const handleApplyPromo = (codeToApply?: string) => {
    const code = (codeToApply ?? promoInput).trim().toUpperCase();
    if (code === 'VISIONORA') {
      setAppliedPromo('VISIONORA');
      setPromoInput('VISIONORA');
      setPromoMessage('VISIONORA applied — 10% instant discount unlocked.');
    } else {
      setAppliedPromo(null);
      setPromoMessage('Invalid code. Try VISIONORA for 10% off.');
    }
  };

  const handleProceedToCheckout = () => {
    const trimmed = deliveryLocation.trim();
    if (trimmed) {
      const pinMatch = trimmed.match(/\b(\d{6})\b/);
      if (pinMatch) {
        setPincode(pinMatch[1]);
      }
      if (!address.trim() && !/^\d{6}$/.test(trimmed)) {
        setAddress(trimmed);
      }
      const dist = estimateDistanceFromShop(trimmed);
      if (dist.isKnownLocation && !dist.matchedPlace.toLowerCase().includes('madurai')) {
        const cleanCity = dist.matchedPlace.replace(/\s*\(\d{6}\)$/, '').trim();
        setCity(cleanCity);
      }
    }
    setStep('checkout');
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanPin = pincode.replace(/\D/g, '');
    if (!customerName.trim() || cleanPhone.length < 10 || !address.trim() || cleanPin.length !== 6) {
      setFormError('Please fill in your name, 10-digit phone, street address, and 6-digit pincode.');
      return;
    }

    setFormError('');
    const hasCustom = items.some((i) => i.isCustomized);
    const estWindow = pincodeCheck
      ? hasCustom
        ? '10–14 Days (Handcrafted in Madurai)'
        : pincodeCheck.deliveryWindow
      : '5–7 Business Days';

    const newReceipt: OrderReceipt = {
      orderId: 'WDR-' + Math.floor(10000 + Math.random() * 90000),
      placedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customerName: customerName.trim(),
      phone: cleanPhone.slice(-10),
      address: address.trim(),
      city: city.trim() || 'Madurai',
      pincode: cleanPin,
      deliveryLocation: deliveryInfo.matchedPlace || `${city.trim() || 'Madurai'} (${cleanPin})`,
      deliveryDistanceKm: deliveryInfo.distanceKm,
      deliveryFee,
      paymentMethod,
      emiMonths: paymentMethod === 'emi' ? emiMonths : undefined,
      monthlyEmi: paymentMethod === 'emi' ? monthlyEmi : undefined,
      promoCode: appliedPromo ?? undefined,
      discountAmount,
      subtotal,
      totalPayable,
      estimatedDelivery: estWindow,
      items: [...items],
    };

    setReceipt(newReceipt);
    setStep('confirmed');
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
    setPromoMessage('');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setReceipt(null);
    }
    onClose();
  };

  const renderTierBannerText = () => {
    if (subtotal > FREE_DELIVERY_THRESHOLD) {
      return (
        <span className="truncate font-semibold">
          Unlocked: FREE Doorstep Delivery everywhere (Above ₹15,000)!
        </span>
      );
    }
    if (subtotal >= 10000) {
      return (
        <span className="truncate tabular-nums">
          First <span className="font-bold">10 km FREE</span> · Add{' '}
          <span className="font-bold">{formatINR(remainingForFree)}</span> for Free Delivery anywhere
        </span>
      );
    }
    if (subtotal >= 5000) {
      return (
        <span className="truncate tabular-nums">
          First <span className="font-bold">5 km FREE</span> · Add{' '}
          <span className="font-bold">{formatINR(remainingForFree)}</span> for Free Delivery anywhere
        </span>
      );
    }
    return (
      <span className="truncate tabular-nums">
        Distance-based delivery fee · Add{' '}
        <span className="font-bold">{formatINR(Math.max(1, 5000 - subtotal))}</span> for 5 km FREE
      </span>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#262422]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart and Checkout"
    >
      <div className="flex-1" onClick={handleCloseDrawer} aria-hidden="true" />

      <aside className="relative w-full max-w-lg bg-[#F7F7F0] border-l border-[#D5D7BE] h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#EAEBD7] border-b border-[#D5D7BE] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="h-8 w-8 rounded-full border border-[#D5D7BE] bg-[#F7F7F0] flex items-center justify-center text-[#262422] hover:bg-[#E7E8D1]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <ShoppingBag className="w-5 h-5 text-[#B85042]" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#262422]">
              {step === 'cart' && `Your Woodra Cart (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Madurai / TN Delivery & EMI'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close cart drawer"
            className="h-9 w-9 rounded-full border border-[#D5D7BE] bg-[#F7F7F0] hover:bg-[#E7E8D1] flex items-center justify-center text-[#262422] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Full-Width Tiered Delivery Progress Strip */}
        {step === 'cart' && items.length > 0 && (
          <div className="px-5 py-3 bg-[#E0E4D2] border-b border-[#D5D7BE]">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#262422] mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <Truck className="w-4 h-4 text-[#3B6E6C] shrink-0" />
                {renderTierBannerText()}
              </div>
              <span className="font-bold text-[#3B6E6C] tabular-nums shrink-0">
                {progressPct}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#C8CEBB] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#3B6E6C] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {step === 'confirmed' && receipt ? (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#A7BEAE]/25 border border-[#3B6E6C] p-5 space-y-2">
                <div className="flex items-center gap-2.5 text-[#3B6E6C]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-serif text-xl font-bold text-[#262422]">
                    Order #{receipt.orderId} Confirmed
                  </h3>
                </div>
                <p className="text-sm text-[#262422]/85">
                  Thank you, <span className="font-semibold">{receipt.customerName}</span>. Our Madurai workshop and dispatch desk have received your order.
                </p>
                <p className="text-xs font-semibold text-[#3B6E6C]">
                  Estimated Delivery: {receipt.estimatedDelivery}
                </p>
              </div>

              <div className="rounded-xl bg-[#E7E8D1]/45 border border-[#D5D7BE] p-4 space-y-2 text-xs sm:text-sm">
                <p className="font-semibold text-[#262422]">Delivery &amp; Payment Summary</p>
                <p className="text-[#262422]/80">
                  {receipt.address}, {receipt.city} – {receipt.pincode}
                </p>
                {typeof receipt.deliveryDistanceKm === 'number' && receipt.deliveryDistanceKm > 0 && (
                  <p className="text-xs text-[#3B6E6C] font-medium tabular-nums">
                    Distance from {SHOWROOM_SHORT}: {receipt.deliveryDistanceKm} km
                  </p>
                )}
                <p className="text-[#262422]/80 tabular-nums">
                  Phone:{' '}
                  <a
                    href={`tel:+91${receipt.phone}`}
                    className="font-semibold text-[#3B6E6C] hover:text-[#B85042] underline underline-offset-2"
                  >
                    +91 {receipt.phone}
                  </a>
                </p>
                <p className="font-medium text-[#262422] pt-1">
                  Payment Mode:{' '}
                  {receipt.paymentMethod === 'emi' &&
                    `Zero-Cost EMI (${receipt.emiMonths} months · ${formatINR(
                      receipt.monthlyEmi ?? 0,
                    )}/mo)`}
                  {receipt.paymentMethod === 'cod' &&
                    `Cash on Delivery (${formatINR(receipt.totalPayable)} due on delivery)`}
                  {receipt.paymentMethod === 'upi' && 'UPI / Card Instant Pay'}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#262422]/70 uppercase tracking-wider">
                  Items Ordered ({receipt.items.length})
                </p>
                {receipt.items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex justify-between gap-3 text-sm bg-[#E7E8D1]/35 border border-[#D5D7BE] rounded-xl p-3"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#262422]">{item.name}</p>
                      <p className="text-xs text-[#262422]/70 tabular-nums">
                        Qty: {item.quantity}
                        {item.isCustomized && item.customizationSummary
                          ? ` · ${item.customizationSummary.woodFinish}`
                          : ''}
                      </p>
                    </div>
                    <p className="font-semibold text-[#262422] tabular-nums shrink-0">
                      {formatINR(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#D5D7BE] pt-3 space-y-1.5 text-sm tabular-nums">
                <div className="flex justify-between text-[#262422]/75">
                  <span>Subtotal</span>
                  <span>{formatINR(receipt.subtotal)}</span>
                </div>
                {receipt.discountAmount > 0 && (
                  <div className="flex justify-between text-[#3B6E6C] font-medium">
                    <span>Promo ({receipt.promoCode})</span>
                    <span>-{formatINR(receipt.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#262422]/80">
                  <span>
                    Delivery Fee
                    {typeof receipt.deliveryDistanceKm === 'number' && receipt.deliveryDistanceKm > 0
                      ? ` (${receipt.deliveryDistanceKm} km)`
                      : ''}
                  </span>
                  <span className={receipt.deliveryFee === 0 ? 'font-semibold text-[#3B6E6C]' : 'font-semibold'}>
                    {receipt.deliveryFee === 0 ? 'FREE' : formatINR(receipt.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base text-[#262422] pt-1">
                  <span>Total Payable</span>
                  <span>{formatINR(receipt.totalPayable)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full h-11 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm font-semibold"
              >
                Continue Browsing Storefront
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="h-14 w-14 mx-auto rounded-2xl bg-[#E7E8D1] border border-[#D5D7BE] flex items-center justify-center text-[#3B6E6C]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#262422]">
                  Your Woodra Cart is Empty
                </h3>
                <p className="text-sm text-[#262422]/70 max-w-xs mx-auto mt-1">
                  Explore our solid teakwood pieces or design your own in the Custom Style Studio.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="h-10 px-5 rounded-lg bg-[#3B6E6C] text-[#F7F7F0] text-sm font-semibold"
              >
                Explore Furniture
              </button>
            </div>
          ) : step === 'cart' ? (
            /* Cart Items List + Distance-Based Delivery Calculator */
            <div className="space-y-4">
              <div className="space-y-3.5">
                {items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="rounded-2xl bg-[#F0F1E4] border border-[#D5D7BE] p-4 flex items-start gap-4"
                  >
                    <div className="w-24 h-20 rounded-xl overflow-hidden border border-[#D5D7BE] shrink-0 bg-[#E7E8D1]">
                      <FurnitureVisual
                        imageUrl={item.imageUrl}
                        illustration={item.illustration}
                        alt={item.name}
                        woodHex={item.customizationSummary?.woodHex}
                        upholsteryHex={item.customizationSummary?.upholsteryHex}
                        className="h-full w-full"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between min-h-[5rem]">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-base font-bold text-[#262422] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#262422]/45 hover:text-[#B85042] p-0.5 shrink-0 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Custom Specs Details (only shown for customized items) */}
                      {item.isCustomized && item.customizationSummary && (
                        <div className="mt-2 p-2.5 rounded-xl bg-[#F7F7F0] border border-[#D5D7BE] text-[11px] text-[#262422]/85 space-y-1">
                          <div className="flex items-center gap-1 font-semibold text-[#B85042]">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span>Custom Build · {item.customizationSummary.designStyle}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="inline-flex items-center gap-1">
                              <span
                                className="h-2.5 w-2.5 rounded-full border border-[#262422]/30"
                                style={{ backgroundColor: item.customizationSummary.woodHex }}
                              />
                              {item.customizationSummary.woodFinish}
                            </span>
                            {item.customizationSummary.upholstery && (
                              <span className="inline-flex items-center gap-1">
                                <span
                                  className="h-2.5 w-2.5 rounded-full border border-[#262422]/30"
                                  style={{
                                    backgroundColor: item.customizationSummary.upholsteryHex,
                                  }}
                                />
                                {item.customizationSummary.upholstery}
                              </span>
                            )}
                          </div>
                          <p className="tabular-nums">
                            Size: {item.customizationSummary.dimensions}
                          </p>
                          {item.customizationSummary.addOns.length > 0 && (
                            <p>Add-Ons: {item.customizationSummary.addOns.join(', ')}</p>
                          )}
                          {item.customizationSummary.styleNotes && (
                            <p className="italic text-[#262422]/70">
                              Note: &ldquo;{item.customizationSummary.styleNotes}&rdquo;
                            </p>
                          )}
                        </div>
                      )}

                      {/* Price & Quantity Stepper */}
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <p className="text-base font-bold text-[#262422] tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </p>

                        <div className="inline-flex items-center rounded-xl border border-[#D5D7BE] bg-[#F7F7F0] h-9">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, -1)}
                            aria-label="Decrease quantity"
                            className="h-full w-8 flex items-center justify-center text-[#262422] hover:bg-[#E7E8D1] rounded-l-xl transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-sm font-semibold tabular-nums text-[#262422]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartItemId, 1)}
                            aria-label="Increase quantity"
                            className="h-full w-8 flex items-center justify-center text-[#262422] hover:bg-[#E7E8D1] rounded-r-xl transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Location & Distance Fee Calculator */}
              {subtotal > FREE_DELIVERY_THRESHOLD ? (
                <div className="rounded-2xl bg-[#DCE5DD]/55 border border-[#3B6E6C]/45 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#3B6E6C] shrink-0" />
                      <h3 className="text-sm font-bold text-[#262422]">
                        Free Doorstep Delivery &amp; Assembly
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#3B6E6C] bg-[#F7F7F0] border border-[#3B6E6C]/30 px-2.5 py-0.5 rounded-md shrink-0">
                      FREE
                    </span>
                  </div>
                  <p className="text-xs text-[#262422]/80">
                    Your order is above ₹15,000, so doorstep delivery and carpenter assembly from{' '}
                    <span className="font-semibold">{STORE_DEFAULT_LOCATION}</span> are completely free.
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#F0F1E4] border border-[#D5D7BE] p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#B85042] shrink-0" />
                      <div>
                        <h3 className="text-sm font-bold text-[#262422]">
                          Delivery Location &amp; Distance Fee
                        </h3>
                        <p className="text-[11px] text-[#262422]/65">
                          Shop Origin: {STORE_DEFAULT_LOCATION}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#3B6E6C] bg-[#F7F7F0] border border-[#D5D7BE] px-2 py-0.5 rounded-md tabular-nums shrink-0">
                      ₹{deliveryInfo.ratePerKm}/km
                    </span>
                  </div>

                  <div>
                    <input
                      type="text"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="Type area, city, or pincode (e.g., Thiruparankundram, 625005, Dindigul)"
                      aria-label="Delivery location for distance and delivery fee"
                      className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F0] border border-[#D5D7BE] text-xs sm:text-sm text-[#262422] placeholder:text-[#262422]/45 focus:outline-none focus:border-[#3B6E6C]"
                    />
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span className="text-[11px] text-[#262422]/60">Popular:</span>
                      {QUICK_LOCATIONS.map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => setDeliveryLocation(loc)}
                          className={`text-[11px] px-2 py-0.5 rounded-md border transition-colors ${
                            deliveryLocation === loc
                              ? 'bg-[#3B6E6C] text-[#F7F7F0] border-[#3B6E6C]'
                              : 'bg-[#F7F7F0] text-[#262422]/80 border-[#D5D7BE] hover:border-[#3B6E6C]'
                          }`}
                        >
                          {loc.replace(', Madurai', '')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Live Distance & Tier Breakdown */}
                  <div className="rounded-xl bg-[#F7F7F0] border border-[#D5D7BE] p-3 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#3B6E6C]">{deliveryInfo.tierLabel}</span>
                    </div>

                    {deliveryInfo.hasLocation ? (
                      <div className="pt-1 border-t border-[#D5D7BE]/70 space-y-1 tabular-nums">
                        <div className="flex items-center justify-between gap-2 text-[#262422]">
                          <span className="inline-flex items-center gap-1.5 min-w-0">
                            <Navigation className="w-3.5 h-3.5 text-[#B85042] shrink-0" />
                            <span className="truncate">
                              Distance to <strong>{storeDistance.matchedPlace}</strong>
                            </span>
                          </span>
                          <span className="font-bold text-[#262422] shrink-0">
                            {storeDistance.distanceKm} km
                          </span>
                        </div>

                        {deliveryInfo.deliveryFee === 0 ? (
                          <p className="text-[#3B6E6C] font-semibold">
                            Within first {deliveryInfo.freeKmLimit} km free radius — Delivery FREE
                          </p>
                        ) : (
                          <p className="text-[#B85042] font-semibold">
                            {deliveryInfo.freeKmLimit > 0
                              ? `First ${deliveryInfo.freeKmLimit} km free · ${deliveryInfo.chargeableKm} extra km × ₹${deliveryInfo.ratePerKm}/km = ${formatINR(deliveryInfo.deliveryFee)}`
                              : `Full distance charge · ${deliveryInfo.distanceKm} km × ₹${deliveryInfo.ratePerKm}/km = ${formatINR(deliveryInfo.deliveryFee)}`}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-[#262422]/65 pt-0.5">
                        Enter your delivery location above to calculate exact km distance from {STORE_DEFAULT_LOCATION} and delivery charge.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Checkout Form with Zero-Cost EMI & COD */
            <form id="woodra-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="rounded-xl bg-[#E7E8D1]/45 border border-[#D5D7BE] p-4 space-y-3">
                <h3 className="text-sm font-bold text-[#262422]">Delivery Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-[#262422]">Full Name</span>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Meenakshi Sundaram"
                      className="mt-1 w-full h-9 px-3 rounded-lg bg-[#F7F7F0] border border-[#D5D7BE] text-sm text-[#262422]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#262422]">Mobile Number</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="mt-1 w-full h-9 px-3 rounded-lg bg-[#F7F7F0] border border-[#D5D7BE] text-sm tabular-nums text-[#262422]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-[#262422]">
                    Delivery Location / Street Address &amp; Landmark
                  </span>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Door No, Street, Area (e.g., Anna Nagar)"
                    className="mt-1 w-full h-9 px-3 rounded-lg bg-[#F7F7F0] border border-[#D5D7BE] text-sm text-[#262422]"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-[#262422]">City / Town</span>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1 w-full h-9 px-3 rounded-lg bg-[#F7F7F0] border border-[#D5D7BE] text-sm text-[#262422]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium text-[#262422]">Pincode</span>
                    <input
                      type="text"
                      maxLength={6}
                      inputMode="numeric"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      className="mt-1 w-full h-9 px-3 rounded-lg bg-[#F7F7F0] border border-[#D5D7BE] text-sm tabular-nums text-[#262422]"
                    />
                  </label>
                </div>

                <div className="rounded-lg bg-[#F7F7F0] border border-[#D5D7BE] p-2.5 text-xs space-y-1 tabular-nums">
                  <div className="flex items-center justify-between gap-2 text-[#262422]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Navigation className="w-3.5 h-3.5 text-[#B85042] shrink-0" />
                      <span>Distance from {SHOWROOM_SHORT}:</span>
                    </span>
                    <span className="font-bold">{deliveryInfo.distanceKm} km</span>
                  </div>
                  <p className="text-[11px] text-[#3B6E6C] font-medium">
                    {deliveryInfo.tierLabel} ·{' '}
                    {deliveryFee === 0 ? 'Delivery FREE' : `Delivery Charge ${formatINR(deliveryFee)}`}
                  </p>
                  {pincodeCheck && (
                    <p className="text-[11px] text-[#262422]/70">
                      {pincodeCheck.zoneLabel} · ETA: {pincodeCheck.deliveryWindow}
                    </p>
                  )}
                </div>
              </div>

              {/* Payment Method: Zero-Cost EMI, COD, UPI */}
              <div className="rounded-xl bg-[#E7E8D1]/45 border border-[#D5D7BE] p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#3B6E6C]" />
                  <h3 className="text-sm font-bold text-[#262422]">Payment Option</h3>
                </div>

                <div className="space-y-2.5">
                  <label
                    className={`block p-3 rounded-xl border cursor-pointer ${
                      paymentMethod === 'emi'
                        ? 'bg-[#F7F7F0] border-[#3B6E6C] ring-1 ring-[#3B6E6C]'
                        : 'bg-[#F7F7F0]/60 border-[#D5D7BE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'emi'}
                          onChange={() => setPaymentMethod('emi')}
                          className="accent-[#3B6E6C]"
                        />
                        <span className="text-sm font-semibold text-[#262422]">
                          Zero-Cost EMI (0% Interest)
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#3B6E6C] tabular-nums">
                        {formatINR(monthlyEmi)}/mo
                      </span>
                    </div>

                    {paymentMethod === 'emi' && (
                      <div className="mt-3 pt-2.5 border-t border-[#D5D7BE] grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {([3, 6, 9, 12] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setEmiMonths(m)}
                            className={`py-1.5 px-2 rounded-lg text-xs font-semibold tabular-nums border ${
                              emiMonths === m
                                ? 'bg-[#3B6E6C] text-[#F7F7F0] border-[#3B6E6C]'
                                : 'bg-[#E7E8D1]/50 text-[#262422] border-[#D5D7BE]'
                            }`}
                          >
                            {m}M · {formatINR(Math.round(totalPayable / m))}
                          </button>
                        ))}
                      </div>
                    )}
                  </label>

                  <label
                    className={`flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#F7F7F0] border-[#3B6E6C] ring-1 ring-[#3B6E6C]'
                        : 'bg-[#F7F7F0]/60 border-[#D5D7BE]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#3B6E6C]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#262422]">
                          Cash on Delivery (COD)
                        </p>
                        <p className="text-xs text-[#262422]/65">
                          Inspect wood finish at doorstep before paying
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#262422] tabular-nums">
                      {formatINR(totalPayable)}
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between gap-2 p-3 rounded-xl border cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'bg-[#F7F7F0] border-[#3B6E6C] ring-1 ring-[#3B6E6C]'
                        : 'bg-[#F7F7F0]/60 border-[#D5D7BE]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="accent-[#3B6E6C]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#262422]">
                          UPI / Debit &amp; Credit Card
                        </p>
                        <p className="text-xs text-[#262422]/65">GPay, PhonePe, RuPay, Visa</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {formError && (
                <p className="text-xs font-semibold text-[#B85042]">{formError}</p>
              )}
            </form>
          )}
        </div>

        {/* Sticky Drawer Footer for Cart & Checkout */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-5 bg-[#EAEBD7] border-t border-[#D5D7BE] space-y-4">
            {/* Inline Promo Code Row */}
            {step === 'cart' && (
              <div className="space-y-1.5">
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="PROMO CODE (TRY VISIONORA)"
                    aria-label="Promo code"
                    className="flex-1 h-11 px-4 rounded-xl bg-[#F7F7F0] border border-[#D5D7BE] text-xs sm:text-sm font-medium uppercase tracking-wide text-[#262422] placeholder:text-[#262422]/45 focus:outline-none focus:border-[#3B6E6C]"
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyPromo()}
                    className="h-11 px-5 rounded-xl bg-[#262422] hover:bg-[#191716] text-[#F7F7F0] text-sm font-semibold shrink-0 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p
                    className={`text-xs font-medium px-1 ${
                      appliedPromo ? 'text-[#3B6E6C]' : 'text-[#B85042]'
                    }`}
                  >
                    {promoMessage}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2 text-sm tabular-nums">
              <div className="flex justify-between text-[#262422]/75">
                <span>Subtotal</span>
                <span className="font-semibold text-[#262422]">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#3B6E6C] font-medium">
                  <span>Promo Discount (VISIONORA)</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between items-start gap-2 text-[#262422]/85">
                <div className="min-w-0">
                  <span>
                    {subtotal > FREE_DELIVERY_THRESHOLD
                      ? 'Madurai & TN Doorstep Delivery'
                      : `Delivery Fee${deliveryInfo.hasLocation ? ` (${deliveryInfo.distanceKm} km)` : ''}`}
                  </span>
                  {subtotal <= FREE_DELIVERY_THRESHOLD &&
                    deliveryInfo.hasLocation &&
                    deliveryFee > 0 && (
                      <p className="text-[11px] text-[#262422]/60">
                        {deliveryInfo.freeKmLimit > 0
                          ? `First ${deliveryInfo.freeKmLimit} km free · ${deliveryInfo.chargeableKm} km × ₹${deliveryInfo.ratePerKm}/km`
                          : `${deliveryInfo.distanceKm} km × ₹${deliveryInfo.ratePerKm}/km`}
                      </p>
                    )}
                </div>
                {subtotal > FREE_DELIVERY_THRESHOLD ? (
                  <span className="font-semibold text-[#3B6E6C] shrink-0">FREE</span>
                ) : !deliveryInfo.hasLocation ? (
                  <span className="text-xs font-semibold text-[#B85042] shrink-0">
                    Enter location
                  </span>
                ) : deliveryFee === 0 ? (
                  <span className="font-semibold text-[#3B6E6C] shrink-0">FREE</span>
                ) : (
                  <span className="font-semibold text-[#262422] shrink-0">
                    {formatINR(deliveryFee)}
                  </span>
                )}
              </div>
              <div className="flex justify-between items-baseline pt-2.5 border-t border-[#D5D7BE]">
                <span className="text-base font-bold text-[#262422]">Total Payable</span>
                <span className="text-xl font-bold text-[#262422]">
                  {formatINR(totalPayable)}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="w-full h-12 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to Madurai / TN Delivery</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="woodra-checkout-form"
                className="w-full h-12 rounded-xl bg-[#B85042] hover:bg-[#9D4236] text-[#F7F7F0] text-sm sm:text-base font-semibold transition-colors"
              >
                Confirm &amp; Place Order ({formatINR(totalPayable)})
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
