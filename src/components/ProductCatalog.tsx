import {
  ArrowUpDown,
  Check,
  Palette,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  MATERIAL_TYPES,
  ROOM_CATEGORIES,
  formatINR,
  getDiscountPercent,
} from '../data/catalog';
import { CategoryKey, MaterialType, Product } from '../types/furniture';
import { FurnitureVisual } from './FurnitureVisual';
import { WOODRA_LOADING_LOGO } from './PageLoader';

export type SortOption = 'popularity' | 'price-asc' | 'price-desc' | 'discount';

interface ProductCatalogProps {
  products: Product[];
  activeCategory: CategoryKey;
  onCategoryChange: (cat: CategoryKey) => void;
  activeMaterial: MaterialType | 'All';
  onMaterialChange: (mat: MaterialType | 'All') => void;
  searchQuery: string;
  onClearSearch: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onAddToCart: (product: Product) => void;
  onCustomizeProduct: (product: Product) => void;
  onPreviewProduct: (product: Product) => void;
  onOpenWoodraBot: () => void;
}

const ROOM_TABS: CategoryKey[] = ['All', ...ROOM_CATEGORIES];
const MATERIALS: (MaterialType | 'All')[] = ['All', ...MATERIAL_TYPES];

export function ProductCatalog({
  products,
  activeCategory,
  onCategoryChange,
  activeMaterial,
  onMaterialChange,
  searchQuery,
  onClearSearch,
  sortBy,
  onSortChange,
  onResetFilters,
  onAddToCart,
  onCustomizeProduct,
  onPreviewProduct,
  onOpenWoodraBot,
}: ProductCatalogProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesMat = activeMaterial === 'All' || item.material === activeMaterial;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.material.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDesc.toLowerCase().includes(query);
      return matchesCat && matchesMat && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'discount') {
        return getDiscountPercent(b.price, b.mrp) - getDiscountPercent(a.price, a.mrp);
      }
      return a.popularityRank - b.popularityRank;
    });
  }, [products, activeCategory, activeMaterial, searchQuery, sortBy]);

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  return (
    <section id="catalog" className="bg-[#E7E8D1] pb-12 lg:pb-16 pt-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Unified Signature Furniture Collection & Dual Filter Card */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-5 sm:p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#262422]">
                  Signature Furniture Collection
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#DCE5DD] text-[#3B6E6C] text-xs font-semibold tabular-nums">
                  {filteredProducts.length} Pieces
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#262422]/70 mt-1">
                Browse {products.length} curated pieces across Wood, Leather &amp; Fabric, Steel &amp; Metal, and Plastic &amp; Fiber.
                {searchQuery.trim() && (
                  <>
                    {' '}
                    · Search: &ldquo;{searchQuery.trim()}&rdquo;{' '}
                    <button
                      type="button"
                      onClick={onClearSearch}
                      className="underline text-[#B85042] font-medium"
                    >
                      Clear
                    </button>
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenWoodraBot}
                className="h-10 px-3.5 rounded-xl bg-[#262422] hover:bg-[#3B6E6C] text-[#F7F7F0] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
              >
                <span className="h-6 w-6 rounded-full bg-[#F7F7F0] p-0.5 flex items-center justify-center overflow-hidden shrink-0">
                  <img
                    src={WOODRA_LOADING_LOGO}
                    alt="Woodra Logo"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span>Woodra Advisor</span>
              </button>

              <div className="inline-flex items-center gap-2 h-10 px-3.5 rounded-xl bg-[#ECECD8] border border-[#D5D7BE]">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#3B6E6C] shrink-0" />
                <span className="text-xs font-medium text-[#262422]/65">Sort:</span>
                <select
                  aria-label="Sort furniture"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-[#262422] focus:outline-none cursor-pointer"
                >
                  <option value="popularity">Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount">Highest Savings</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-[#D5D7BE] my-4" />

          {/* 7 Room Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#262422]/60 mr-1">
              Room Category:
            </span>
            {ROOM_TABS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#3B6E6C] text-[#F7F7F0]'
                      : 'bg-[#ECECD8] text-[#262422]/85 hover:bg-[#DFDFC7]'
                  }`}
                >
                  {cat === 'All' ? 'All Rooms' : cat}
                </button>
              );
            })}
          </div>

          {/* 4 Material Type Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#262422]/60 mr-1">
              Material Type:
            </span>
            {MATERIALS.map((mat) => {
              const active = activeMaterial === mat;
              return (
                <button
                  key={mat}
                  type="button"
                  onClick={() => onMaterialChange(mat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#B85042] text-[#F7F7F0]'
                      : 'bg-[#ECECD8] text-[#262422]/85 hover:bg-[#DFDFC7]'
                  }`}
                >
                  {mat === 'All' ? 'All Materials' : mat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty Filter State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#262422] mb-2">
              No matching furniture found
            </p>
            <p className="text-sm text-[#262422]/70 max-w-md mx-auto mb-6">
              Try clearing your search term or switching room categories and materials—or craft a custom build in our Custom Style Studio.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="h-10 px-5 rounded-lg bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm font-medium inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          /* 3-Column Desktop Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredProducts.map((product) => {
              const discountPct = getDiscountPercent(product.price, product.mrp);
              const isAdded = recentlyAddedId === product.id;
              const monthlyEmi = Math.max(199, Math.round(product.price / 6));

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B6E6C]/60 hover:shadow-md"
                >
                  <div>
                    {/* Clickable Fixed aspect-[4/3] photo container with overlay badges */}
                    <button
                      type="button"
                      onClick={() => onPreviewProduct(product)}
                      aria-label={`View furniture details for ${product.name}`}
                      className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#D5D7BE] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3B6E6C]"
                    >
                      <FurnitureVisual
                        imageUrl={product.imageUrl}
                        illustration={product.illustration}
                        alt={`${product.name} — ${product.material}`}
                        className="h-full w-full"
                        imageClassName={`group-hover:scale-105 ${product.imagePositionClass ?? ''}`}
                        imageFilterClass={product.imageFilterClass}
                      />

                      {/* Top-Left Overlay Badges */}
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

                      {/* Top-Right Discount Pill */}
                      {discountPct > 0 && (
                        <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-[#262422]/90 text-[#F7F7F0] text-[11px] font-bold tabular-nums shadow-sm">
                          {discountPct}% OFF
                        </span>
                      )}

                      {/* Subtle Hover Preview Prompt */}
                      <span className="absolute bottom-2.5 right-2.5 z-10 px-2.5 py-1 rounded-lg bg-[#262422]/80 text-[#F7F7F0] text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        View Details
                      </span>
                    </button>

                    <div className="p-5">
                      {/* Material Badge & Star Rating */}
                      <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#DCE5DD] text-[#3B6E6C] text-[11px] font-bold uppercase tracking-wider">
                          {product.material}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#262422] tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-[#B85042] text-[#B85042]" />
                          {product.rating.toFixed(1)}
                          <span className="text-[#262422]/55 font-normal">
                            ({product.reviewCount})
                          </span>
                        </span>
                      </div>

                      <h3 className="font-serif text-lg font-bold text-[#262422] leading-snug mb-1.5">
                        <button
                          type="button"
                          onClick={() => onPreviewProduct(product)}
                          className="text-left hover:text-[#B85042] transition-colors focus-visible:outline-none focus-visible:underline"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <p className="text-xs sm:text-[13px] text-[#262422]/75 line-clamp-2 mb-3">
                        {product.shortDesc}
                      </p>

                      {/* Dimensions & Delivery Window */}
                      <div className="flex items-center gap-1.5 text-[11px] text-[#262422]/70 pt-2.5 border-t border-[#D5D7BE]/65 tabular-nums">
                        <Ruler className="w-3.5 h-3.5 text-[#3B6E6C] shrink-0" />
                        <span className="truncate">
                          {product.dimensionsFt} · {product.deliveryLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Price, EMI & Action Footer */}
                  <div className="px-5 pb-5 pt-1">
                    <div className="flex items-baseline justify-between gap-2 mb-3.5 pt-2.5 border-t border-[#D5D7BE]/65 tabular-nums">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-[#262422]">
                          {formatINR(product.price)}
                        </span>
                        <span className="text-xs sm:text-sm text-[#262422]/45 line-through">
                          {formatINR(product.mrp)}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#3B6E6C]">
                        EMI {formatINR(monthlyEmi)}/mo
                      </span>
                    </div>

                    <div
                      className={`grid gap-2.5 ${
                        product.isCustomizable ? 'grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {product.isCustomizable && (
                        <button
                          type="button"
                          onClick={() => onCustomizeProduct(product)}
                          className="h-10 px-3 rounded-xl border border-[#B85042] text-[#B85042] hover:bg-[#B85042]/10 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85042]"
                        >
                          <Palette className="w-3.5 h-3.5 shrink-0" />
                          <span>Customize</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`h-10 px-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262422] ${
                          isAdded
                            ? 'bg-[#262422] text-[#F7F7F0]'
                            : 'bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>Added to Cart</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
