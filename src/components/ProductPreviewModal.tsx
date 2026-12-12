import {
  ArrowRight,
  Check,
  Clock,
  Palette,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatINR, getDiscountPercent } from '../data/catalog';
import { Product } from '../types/furniture';
import { FurnitureVisual } from './FurnitureVisual';

interface ProductPreviewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onCustomize: (product: Product) => void;
}

export function ProductPreviewModal({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onCustomize,
}: ProductPreviewModalProps) {
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setAddedFeedback(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const discountPct = getDiscountPercent(product.price, product.mrp);
  const monthlyEmi = Math.max(199, Math.round(product.price / 6));

  const handleAddClick = () => {
    onAddToCart(product);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#262422]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#F7F7F0] border border-[#D5D7BE] shadow-2xl">
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#F7F7F0]/95 backdrop-blur-md border-b border-[#D5D7BE]">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3B6E6C] truncate">
              {product.category} · {product.material}
            </p>
            <h2
              id="product-preview-title"
              className="font-serif text-lg sm:text-xl font-bold text-[#262422] truncate"
            >
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close furniture details"
            className="h-9 w-9 rounded-lg border border-[#D5D7BE] bg-[#E7E8D1]/60 hover:bg-[#E7E8D1] text-[#262422] flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Body */}
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: High-Resolution Product Photo */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#D5D7BE] bg-[#EFEFD9]">
              <FurnitureVisual
                imageUrl={product.imageUrl}
                illustration={product.illustration}
                alt={`${product.name} — ${product.material}`}
                className="h-full w-full"
                imageClassName={`h-full w-full object-cover ${product.imagePositionClass ?? ''}`}
                imageFilterClass={product.imageFilterClass}
              />

              <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[#B85042] text-[#F7F7F0] text-[11px] font-bold shadow-sm">
                  {product.highlightTag}
                </span>
                {product.isCustomizable && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F7F7F0]/95 text-[#262422] text-[11px] font-semibold shadow-sm border border-[#D5D7BE]">
                    <Sparkles className="w-3 h-3 text-[#B85042]" />
                    <span>Customizable</span>
                  </span>
                )}
              </div>

              {discountPct > 0 && (
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-[#262422]/90 text-[#F7F7F0] text-[11px] font-bold tabular-nums shadow-sm">
                  {discountPct}% OFF
                </span>
              )}
            </div>

            {product.isCustomizable && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCustomize(product);
                }}
                className="w-full h-10 px-4 rounded-xl border border-[#B85042] bg-[#E7E8D1]/50 hover:bg-[#B85042]/10 text-[#B85042] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Palette className="w-4 h-4 shrink-0" />
                <span>Customize Finish, Fabric &amp; Dimensions</span>
              </button>
            )}
          </div>

          {/* Right: Complete Details + Bottom Action Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#3B6E6C] uppercase tracking-wider">
                  {product.material}
                </span>
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#262422] tabular-nums">
                  <Star className="w-4 h-4 fill-[#B85042] text-[#B85042]" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-[#262422]/60 font-normal">
                    ({product.reviewCount} verified reviews)
                  </span>
                </span>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#262422] leading-tight">
                  {product.name}
                </h3>
                <p className="text-sm text-[#262422]/80 leading-relaxed mt-2.5">
                  {product.shortDesc}
                </p>
              </div>

              {/* Price Block */}
              <div className="rounded-xl bg-[#E7E8D1]/60 border border-[#D5D7BE] p-4 tabular-nums">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-bold text-[#262422]">
                    {formatINR(product.price)}
                  </span>
                  {product.mrp > product.price && (
                    <span className="text-sm text-[#262422]/50 line-through">
                      {formatINR(product.mrp)}
                    </span>
                  )}
                  {discountPct > 0 && (
                    <span className="text-xs font-bold text-[#B85042]">
                      Save {formatINR(product.mrp - product.price)} ({discountPct}% OFF)
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-[#3B6E6C] mt-1">
                  Zero-Cost EMI starting at {formatINR(monthlyEmi)}/month · Promo VISIONORA eligible
                </p>
              </div>

              {/* Specifications List */}
              <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-[#262422]/85">
                <div className="flex items-center gap-2.5">
                  <Ruler className="w-4 h-4 text-[#3B6E6C] shrink-0" />
                  <span>
                    <strong className="text-[#262422]">Dimensions:</strong> {product.dimensionsFt}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#3B6E6C] shrink-0" />
                  <span>
                    <strong className="text-[#262422]">Dispatch:</strong> {product.deliveryLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-[#3B6E6C] shrink-0" />
                  <span>
                    <strong className="text-[#262422]">Delivery:</strong>{' '}
                    {product.price > 15000
                      ? 'Free doorstep delivery & assembly across Madurai & TN'
                      : product.price >= 10000
                        ? 'First 10 km free from Madurai shop (₹25/km beyond 10 km)'
                        : product.price >= 5000
                          ? 'First 5 km free from Madurai shop (₹25/km beyond 5 km)'
                          : 'Distance-based delivery charge from Madurai shop (₹25/km)'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#3B6E6C] shrink-0" />
                  <span>
                    <strong className="text-[#262422]">Craft Assurance:</strong> Woodra Madurai quality warranty &amp; Cash on Delivery / UPI / EMI
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions: Add to Cart & Buy Now */}
            <div className="pt-4 border-t border-[#D5D7BE] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddClick}
                className={`h-12 px-5 rounded-xl text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262422] ${
                  addedFeedback
                    ? 'bg-[#262422] text-[#F7F7F0]'
                    : 'bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onBuyNow(product)}
                className="h-12 px-5 rounded-xl bg-[#B85042] hover:bg-[#9C3F32] text-[#F7F7F0] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85042]"
              >
                <span>Buy Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
