import { CATEGORY_STRIP_ITEMS, PRODUCTS } from '../data/catalog';
import { CategoryKey } from '../types/furniture';
import { FurnitureVisual } from './FurnitureVisual';

interface CategoryStripProps {
  activeStripKey: string;
  onSelectStripItem: (key: string, category: CategoryKey) => void;
}

export function CategoryStrip({ activeStripKey, onSelectStripItem }: CategoryStripProps) {
  const getCountForCategory = (cat: CategoryKey) => {
    if (cat === 'All') return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === cat).length;
  };

  return (
    <section
      aria-label="Shop by Room and Function"
      className="bg-[#E7E8D1] pt-2 pb-10 lg:pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#B85042] mb-1">
              Shop by Room &amp; Function
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#262422]">
              Curated Categories for Every Corner
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#262422]/70">
            Tap any of our 7 room collections to filter instantly
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
          {CATEGORY_STRIP_ITEMS.map((item) => {
            const isSelected = activeStripKey === item.key;
            const itemCount = getCountForCategory(item.categoryFilter);

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectStripItem(item.key, item.categoryFilter)}
                className={`group text-left rounded-2xl overflow-hidden bg-[#F7F7F0] border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85042] ${
                  isSelected
                    ? 'border-2 border-[#B85042] shadow-sm -translate-y-0.5'
                    : 'border-[#D5D7BE] hover:border-[#B85042]/60 hover:-translate-y-0.5'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <FurnitureVisual
                    imageUrl={item.imageUrl}
                    illustration="vaigai-sofa"
                    alt={item.label}
                    className="h-full w-full"
                    imageClassName={`group-hover:scale-105 ${item.imagePositionClass ?? ''}`}
                    imageFilterClass={item.imageFilterClass}
                  />
                  <span
                    className={`absolute top-2.5 right-2.5 h-6 min-w-[24px] px-1.5 rounded-full text-[11px] font-bold tabular-nums flex items-center justify-center shadow-sm ${
                      isSelected
                        ? 'bg-[#B85042] text-[#F7F7F0]'
                        : 'bg-[#F7F7F0]/95 text-[#262422]'
                    }`}
                  >
                    {itemCount}
                  </span>
                </div>
                <div className="p-3.5">
                  <p
                    className={`text-sm font-bold truncate ${
                      isSelected ? 'text-[#B85042]' : 'text-[#262422]'
                    }`}
                  >
                    {item.label}
                  </p>
                  <p className="text-xs text-[#262422]/65 truncate mt-0.5">{item.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
