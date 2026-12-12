import { ArrowRight, Check, Clock, Layers, Ruler, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import {
  ADD_ON_OPTIONS,
  BESPOKE_BASE_PRICE,
  DESIGN_STYLES,
  HERO_SHOWCASE_IMAGE,
  PRODUCTS,
  SIZE_OPTIONS,
  UPHOLSTERY_OPTIONS,
  WOOD_FINISHES,
  calculateCustomPrice,
  formatINR,
  getDiscountPercent,
} from '../data/catalog';
import { CustomizationConfig, SizeTierId } from '../types/furniture';
import { ArchitecturalFurnitureSvg, FurnitureVisual } from './FurnitureVisual';

interface CustomStudioFormProps {
  config: CustomizationConfig;
  onChange: (next: CustomizationConfig) => void;
  onAddCustomToCart: (config: CustomizationConfig) => void;
  onBuyCustomNow?: (config: CustomizationConfig) => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

export function CustomStudioContent({
  config,
  onChange,
  onAddCustomToCart,
  onBuyCustomNow,
  isModal = false,
  onCloseModal,
}: CustomStudioFormProps) {
  const [previewMode, setPreviewMode] = useState<'blueprint' | 'photo'>('blueprint');
  const calc = calculateCustomPrice(config);
  const discountPct = getDiscountPercent(calc.finalPrice, calc.finalMrp);
  const monthlyEmi = Math.round(calc.finalPrice / 12);

  const handleBaseProductChange = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    onChange({
      ...config,
      baseProductId: productId,
      customLengthFt: prod ? prod.lengthFt : 6.0,
      customWidthFt: prod ? prod.widthFt : 3.0,
    });
  };

  const toggleAddOn = (addOnId: string) => {
    const exists = config.addOnIds.includes(addOnId);
    onChange({
      ...config,
      addOnIds: exists
        ? config.addOnIds.filter((id) => id !== addOnId)
        : [...config.addOnIds, addOnId],
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left 7 Columns: Customization Controls */}
      <div className="lg:col-span-7 space-y-6">
        {/* 1. Base Furniture Selection */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <label
              htmlFor={isModal ? 'modal-base-furniture' : 'studio-base-furniture'}
              className="text-sm font-semibold text-[#262422]"
            >
              1. Select Base Furniture Piece
            </label>
            <span className="text-xs text-[#B85042] font-medium">
              {calc.product ? calc.product.material : 'Custom Timber Build'}
            </span>
          </div>
          <select
            id={isModal ? 'modal-base-furniture' : 'studio-base-furniture'}
            value={config.baseProductId}
            onChange={(e) => handleBaseProductChange(e.target.value)}
            className="w-full h-11 px-3.5 rounded-lg bg-[#E7E8D1]/55 border border-[#D5D7BE] text-sm font-medium text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
          >
            {PRODUCTS.filter((p) => p.isCustomizable).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({formatINR(p.price)} base)
              </option>
            ))}
            <option value="bespoke-custom">
              Bespoke Custom Order — Built from Your Sketch ({formatINR(BESPOKE_BASE_PRICE)} base)
            </option>
          </select>
        </div>

        {/* 2. Design Style */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-5">
          <p className="text-sm font-semibold text-[#262422] mb-3">
            2. Choose Architectural Design Style
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DESIGN_STYLES.map((style) => {
              const selected = config.designStyleId === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => onChange({ ...config, designStyleId: style.id })}
                  className={`text-left p-3.5 rounded-xl border transition-colors duration-150 ${
                    selected
                      ? 'bg-[#3B6E6C]/10 border-[#3B6E6C] ring-1 ring-[#3B6E6C]'
                      : 'bg-[#E7E8D1]/35 border-[#D5D7BE] hover:border-[#3B6E6C]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#262422]">{style.label}</span>
                    <span className="text-xs font-semibold text-[#3B6E6C] tabular-nums shrink-0">
                      {style.priceDelta === 0 ? 'Included' : `+${formatINR(style.priceDelta)}`}
                    </span>
                  </div>
                  <p className="text-xs text-[#262422]/70 mt-1">{style.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Wood Type & Polish Finish */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-sm font-semibold text-[#262422]">
              3. Wood Type &amp; Polish Finish
            </p>
            <span className="text-xs text-[#262422]/70">{calc.woodFinish.name}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {WOOD_FINISHES.map((wood) => {
              const selected = config.woodFinishId === wood.id;
              return (
                <button
                  key={wood.id}
                  type="button"
                  onClick={() => onChange({ ...config, woodFinishId: wood.id })}
                  className={`group text-left p-2.5 rounded-xl border transition-all duration-150 ${
                    selected
                      ? 'border-[#3B6E6C] bg-[#3B6E6C]/8 ring-1 ring-[#3B6E6C]'
                      : 'border-[#D5D7BE] bg-[#E7E8D1]/30 hover:border-[#B85042]/60'
                  }`}
                >
                  <div
                    className="h-10 w-full rounded-lg border border-[#262422]/15 mb-2 relative overflow-hidden flex items-center justify-center"
                    style={{
                      background: `repeating-linear-gradient(25deg, ${wood.hex}, ${wood.hex} 6px, ${wood.grainHex} 6px, ${wood.grainHex} 8px)`,
                    }}
                  >
                    {selected && (
                      <span className="h-5 w-5 rounded-full bg-[#F7F7F0] text-[#262422] flex items-center justify-center shadow-sm">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-[#262422] leading-tight">
                    {wood.name}
                  </p>
                  <p className="text-[11px] text-[#262422]/65 tabular-nums mt-0.5">
                    {wood.priceDelta === 0 ? 'Standard' : `+${formatINR(wood.priceDelta)}`}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Upholstery Fabric & Color */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-sm font-semibold text-[#262422]">
              4. Upholstery Fabric &amp; Color
            </p>
            <span className="text-xs text-[#262422]/70">
              {calc.hasUpholstery
                ? calc.upholstery.name
                : 'Solid-Wood Build (No Upholstery Required)'}
            </span>
          </div>

          {calc.hasUpholstery ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {UPHOLSTERY_OPTIONS.map((fab) => {
                const selected = config.upholsteryId === fab.id;
                return (
                  <button
                    key={fab.id}
                    type="button"
                    onClick={() => onChange({ ...config, upholsteryId: fab.id })}
                    className={`text-left p-2.5 rounded-xl border transition-all duration-150 ${
                      selected
                        ? 'border-[#3B6E6C] bg-[#3B6E6C]/8 ring-1 ring-[#3B6E6C]'
                        : 'border-[#D5D7BE] bg-[#E7E8D1]/30 hover:border-[#B85042]/60'
                    }`}
                  >
                    <div
                      className="h-10 w-full rounded-lg border border-[#262422]/15 mb-2 flex items-center justify-center"
                      style={{
                        background: `repeating-linear-gradient(45deg, ${fab.hex}, ${fab.hex} 4px, ${fab.weaveHex} 4px, ${fab.weaveHex} 5px)`,
                      }}
                    >
                      {selected && (
                        <span className="h-5 w-5 rounded-full bg-[#F7F7F0] text-[#262422] flex items-center justify-center shadow-sm">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#262422] leading-tight">
                      {fab.name}
                    </p>
                    <p className="text-[11px] text-[#262422]/65 tabular-nums mt-0.5">
                      {fab.priceDelta === 0 ? 'Standard' : `+${formatINR(fab.priceDelta)}`}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[#262422]/75 bg-[#E7E8D1]/50 border border-[#D5D7BE] rounded-lg p-3">
              {calc.product?.name} is an all-timber artisan design. You can still pair it with Brass Inlay Detailing or Extra Cushion throws below.
            </p>
          )}
        </div>

        {/* 5. Size & Dimensions */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Ruler className="w-4 h-4 text-[#3B6E6C]" />
            <p className="text-sm font-semibold text-[#262422]">5. Size &amp; Dimensions</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SIZE_OPTIONS.map((sz) => {
              const selected = config.sizeTierId === sz.id;
              return (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => onChange({ ...config, sizeTierId: sz.id as SizeTierId })}
                  className={`text-left p-3 rounded-xl border transition-colors ${
                    selected
                      ? 'border-[#3B6E6C] bg-[#3B6E6C]/10 ring-1 ring-[#3B6E6C]'
                      : 'border-[#D5D7BE] bg-[#E7E8D1]/35 hover:border-[#3B6E6C]/60'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#262422]">{sz.label}</p>
                  <p className="text-xs text-[#262422]/70 mt-0.5">{sz.detail}</p>
                </button>
              );
            })}
          </div>

          {config.sizeTierId === 'custom' && (
            <div className="mt-4 pt-4 border-t border-[#D5D7BE] grid grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-semibold text-[#262422]">
                  Custom Length (ft)
                </span>
                <input
                  type="number"
                  min={2}
                  max={14}
                  step={0.5}
                  value={config.customLengthFt}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      customLengthFt: Math.max(2, Math.min(14, Number(e.target.value) || 2)),
                    })
                  }
                  className="mt-1 w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/50 border border-[#D5D7BE] text-sm font-medium tabular-nums text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-[#262422]">
                  Custom Width / Depth (ft)
                </span>
                <input
                  type="number"
                  min={1.5}
                  max={10}
                  step={0.5}
                  value={config.customWidthFt}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      customWidthFt: Math.max(1.5, Math.min(10, Number(e.target.value) || 1.5)),
                    })
                  }
                  className="mt-1 w-full h-10 px-3 rounded-lg bg-[#E7E8D1]/50 border border-[#D5D7BE] text-sm font-medium tabular-nums text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                />
              </label>
            </div>
          )}
        </div>

        {/* 6. Smart Add-Ons & Notes */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-5 space-y-5">
          <div>
            <p className="text-sm font-semibold text-[#262422] mb-3">
              6. Smart Craftsmanship Add-Ons
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ADD_ON_OPTIONS.map((addon) => {
                const checked = config.addOnIds.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#3B6E6C] bg-[#3B6E6C]/8'
                        : 'border-[#D5D7BE] bg-[#E7E8D1]/30 hover:border-[#3B6E6C]/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddOn(addon.id)}
                      className="mt-0.5 h-4 w-4 rounded accent-[#3B6E6C]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-[#262422]">
                          {addon.label}
                        </span>
                        <span className="text-xs font-semibold text-[#B85042] tabular-nums shrink-0">
                          +{formatINR(addon.price)}
                        </span>
                      </div>
                      <p className="text-xs text-[#262422]/65 mt-0.5">{addon.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor={isModal ? 'modal-style-notes' : 'studio-style-notes'}
              className="block text-sm font-semibold text-[#262422] mb-2"
            >
              7. Special Style Notes for Our Madurai Carpenters
            </label>
            <textarea
              id={isModal ? 'modal-style-notes' : 'studio-style-notes'}
              rows={2}
              value={config.styleNotes}
              onChange={(e) => onChange({ ...config, styleNotes: e.target.value })}
              placeholder="e.g., Match leg height to 16 inches, chamfered armrest edges, or attach reference dimensions..."
              className="w-full p-3 rounded-xl bg-[#E7E8D1]/45 border border-[#D5D7BE] text-sm text-[#262422] placeholder:text-[#262422]/45 focus:outline-none focus:border-[#3B6E6C]"
            />
          </div>
        </div>
      </div>

      {/* Right 5 Columns: Live Swatch Board & Dynamic Spec Card */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl overflow-hidden shadow-sm">
          {/* Interactive Live Architectural Blueprint & Studio Photo Switcher */}
          <div className="aspect-[4/3] border-b border-[#D5D7BE] relative overflow-hidden">
            {previewMode === 'blueprint' ? (
              <ArchitecturalFurnitureSvg
                illustration={calc.product ? calc.product.illustration : 'bespoke-custom'}
                woodHex={calc.woodFinish.hex}
                grainHex={calc.woodFinish.grainHex}
                upholsteryHex={calc.upholstery.hex}
                weaveHex={calc.upholstery.weaveHex}
                designStyleId={config.designStyleId}
                sizeTierId={config.sizeTierId}
                lengthFt={config.customLengthFt}
                widthFt={config.customWidthFt}
                baseLengthFt={calc.product ? calc.product.lengthFt : 6.0}
                baseWidthFt={calc.product ? calc.product.widthFt : 3.0}
                addOnIds={config.addOnIds}
              />
            ) : (
              <FurnitureVisual
                imageUrl={calc.product?.imageUrl ?? HERO_SHOWCASE_IMAGE}
                illustration={calc.product ? calc.product.illustration : 'bespoke-custom'}
                alt={calc.product ? calc.product.name : 'Bespoke Woodra Furniture'}
                woodHex={calc.woodFinish.hex}
                upholsteryHex={calc.upholstery.hex}
                className="h-full w-full"
                imageClassName={calc.product?.imagePositionClass ?? ''}
              />
            )}

            <div className="absolute top-3 left-3 z-20 bg-[#F7F7F0]/92 backdrop-blur-sm border border-[#D5D7BE] rounded-lg px-2.5 py-1 text-[11px] font-semibold text-[#262422]">
              {calc.designStyle.label}
            </div>

            <div className="absolute top-3 right-3 z-20 flex items-center bg-[#F7F7F0]/92 backdrop-blur-sm border border-[#D5D7BE] rounded-lg p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setPreviewMode('blueprint')}
                className={`px-2 py-1 rounded-md transition-colors ${
                  previewMode === 'blueprint'
                    ? 'bg-[#3B6E6C] text-[#F7F7F0]'
                    : 'text-[#262422]/75 hover:text-[#262422]'
                }`}
              >
                Live Blueprint
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('photo')}
                className={`px-2 py-1 rounded-md transition-colors ${
                  previewMode === 'photo'
                    ? 'bg-[#3B6E6C] text-[#F7F7F0]'
                    : 'text-[#262422]/75 hover:text-[#262422]'
                }`}
              >
                Studio Photo
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#B85042] tracking-wide">
                Custom Configuration Summary
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#262422] mt-0.5">
                {calc.product ? calc.product.name : 'Bespoke Custom Furniture Order'}
              </h3>
              <p className="text-xs text-[#262422]/70 mt-1 tabular-nums">
                Dimensions: <span className="font-medium text-[#262422]">{calc.dimensionLabel}</span>
              </p>
            </div>

            {/* Live Swatch Board Pair */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#E7E8D1]/55 border border-[#D5D7BE]">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-8 w-8 rounded-lg border border-[#262422]/20 shrink-0"
                    style={{
                      background: `repeating-linear-gradient(25deg, ${calc.woodFinish.hex}, ${calc.woodFinish.hex} 5px, ${calc.woodFinish.grainHex} 5px, ${calc.woodFinish.grainHex} 7px)`,
                    }}
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#262422]/65">Wood Polish</p>
                    <p className="text-xs font-semibold text-[#262422] truncate">
                      {calc.woodFinish.name}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#E7E8D1]/55 border border-[#D5D7BE]">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-8 w-8 rounded-lg border border-[#262422]/20 shrink-0"
                    style={{
                      background: calc.hasUpholstery
                        ? `repeating-linear-gradient(45deg, ${calc.upholstery.hex}, ${calc.upholstery.hex} 4px, ${calc.upholstery.weaveHex} 4px, ${calc.upholstery.weaveHex} 5px)`
                        : calc.woodFinish.hex,
                    }}
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#262422]/65">
                      {calc.hasUpholstery ? 'Upholstery' : 'Finish Grade'}
                    </p>
                    <p className="text-xs font-semibold text-[#262422] truncate">
                      {calc.hasUpholstery ? calc.upholstery.name : calc.woodFinish.woodOrigin}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Spec Breakdown */}
            <div className="border-t border-b border-[#D5D7BE] py-3.5 space-y-2 text-xs sm:text-sm tabular-nums">
              <div className="flex justify-between text-[#262422]/80">
                <span>Piece &amp; Size ({calc.sizeOption.label})</span>
                <span className="font-medium text-[#262422]">
                  {formatINR(calc.sizeAdjustedBase)}
                </span>
              </div>
              <div className="flex justify-between text-[#262422]/80">
                <span>Style ({calc.designStyle.label})</span>
                <span className="font-medium text-[#262422]">
                  {calc.designStyle.priceDelta === 0
                    ? 'Included'
                    : `+${formatINR(calc.designStyle.priceDelta)}`}
                </span>
              </div>
              <div className="flex justify-between text-[#262422]/80">
                <span>Polish ({calc.woodFinish.name})</span>
                <span className="font-medium text-[#262422]">
                  {calc.woodFinish.priceDelta === 0
                    ? 'Included'
                    : `+${formatINR(calc.woodFinish.priceDelta)}`}
                </span>
              </div>
              {calc.hasUpholstery && (
                <div className="flex justify-between text-[#262422]/80">
                  <span>Fabric ({calc.upholstery.name})</span>
                  <span className="font-medium text-[#262422]">
                    {calc.upholsteryDelta === 0
                      ? 'Included'
                      : `+${formatINR(calc.upholsteryDelta)}`}
                  </span>
                </div>
              )}
              {calc.selectedAddOns.length > 0 && (
                <div className="flex justify-between text-[#262422]/80">
                  <span>
                    Add-Ons ({calc.selectedAddOns.map((a) => a.label).join(', ')})
                  </span>
                  <span className="font-medium text-[#262422]">
                    +{formatINR(calc.addOnsTotal)}
                  </span>
                </div>
              )}
            </div>

            {/* Total Price & Madurai Delivery Timeline */}
            <div>
              <div className="flex items-baseline justify-between gap-2 tabular-nums">
                <div>
                  <span className="text-2xl sm:text-3xl font-bold text-[#262422]">
                    {formatINR(calc.finalPrice)}
                  </span>
                  <span className="text-sm text-[#262422]/50 line-through ml-2">
                    {formatINR(calc.finalMrp)}
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#B85042]">
                  {discountPct}% off · Zero-Cost EMI {formatINR(monthlyEmi)}/mo
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#3B6E6C] bg-[#A7BEAE]/25 border border-[#A7BEAE] rounded-lg px-3 py-2">
                <Clock className="w-4 h-4 shrink-0" />
                <span>
                  {calc.finalPrice > 15000
                    ? 'Ready in 10–14 Days in Madurai · Free Delivery & Home Assembly'
                    : 'Ready in 10–14 Days in Madurai · Tiered Distance Delivery'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddCustomToCart(config);
                  if (onCloseModal) onCloseModal();
                }}
                className="w-full h-12 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262422]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onBuyCustomNow) {
                    onBuyCustomNow(config);
                  } else {
                    onAddCustomToCart(config);
                  }
                  if (onCloseModal) onCloseModal();
                }}
                className="w-full h-12 rounded-xl bg-[#B85042] hover:bg-[#9C3F32] text-[#F7F7F0] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85042]"
              >
                <span>Buy Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CustomStudioSectionProps {
  config: CustomizationConfig;
  onChange: (next: CustomizationConfig) => void;
  onAddCustomToCart: (config: CustomizationConfig) => void;
  onBuyCustomNow?: (config: CustomizationConfig) => void;
}

export function CustomStudioSection({
  config,
  onChange,
  onAddCustomToCart,
}: CustomStudioSectionProps) {
  return (
    <section
      id="custom-studio"
      className="bg-[#E7E8D1] py-14 lg:py-20 border-t border-[#D5D7BE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#B85042] mb-2">
            <Layers className="w-4 h-4" />
            <span>Madurai Custom Workshop</span>
          </div>
          <h2
            className="font-serif text-3xl sm:text-4xl font-bold text-[#262422] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Custom Style Studio — Tailor Made for Your Home
          </h2>
          <p className="text-sm sm:text-base text-[#262422]/80">
            Select any Woodra silhouette or start a bespoke build. Preview real wood grain polishes, upholstery textiles, exact dimensions in feet, and craftsmanship add-ons with instant pricing.
          </p>
        </div>

        <CustomStudioContent
          config={config}
          onChange={onChange}
          onAddCustomToCart={onAddCustomToCart}
        />
      </div>
    </section>
  );
}

interface CustomStudioModalProps {
  open: boolean;
  config: CustomizationConfig;
  onChange: (next: CustomizationConfig) => void;
  onClose: () => void;
  onAddCustomToCart: (config: CustomizationConfig) => void;
  onBuyCustomNow?: (config: CustomizationConfig) => void;
}

export function CustomStudioModal({
  open,
  config,
  onChange,
  onClose,
  onAddCustomToCart,
  onBuyCustomNow,
}: CustomStudioModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#262422]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-modal-title"
    >
      <div className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#E7E8D1] border border-[#D5D7BE] shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#F7F7F0]/95 backdrop-blur-md border-b border-[#D5D7BE]">
          <div className="flex items-center gap-2.5 min-w-0">
            <Sparkles className="w-4 h-4 text-[#B85042] shrink-0" />
            <h2
              id="custom-modal-title"
              className="font-serif text-lg sm:text-xl font-bold text-[#262422] truncate"
            >
              Woodra Custom Style Studio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer modal"
            className="h-9 w-9 rounded-lg border border-[#D5D7BE] bg-[#E7E8D1]/60 hover:bg-[#E7E8D1] text-[#262422] flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-7">
          <CustomStudioContent
            config={config}
            onChange={onChange}
            onAddCustomToCart={onAddCustomToCart}
            onBuyCustomNow={onBuyCustomNow}
            isModal
            onCloseModal={onClose}
          />
        </div>
      </div>
    </div>
  );
}
