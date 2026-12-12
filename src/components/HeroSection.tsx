import { ArrowRight, Hammer, Sparkles, Star } from 'lucide-react';
import {
  HERO_SHOWCASE_IMAGE,
  SHOWROOM_MAPS_URL,
  SHOWROOM_SHORT,
  formatINR,
} from '../data/catalog';
import { FurnitureVisual } from './FurnitureVisual';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onOpenCustomStudio: () => void;
  onCustomizeFeatured: () => void;
}

export function HeroSection({
  onExploreCollection,
  onOpenCustomStudio,
  onCustomizeFeatured,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-gradient-to-br from-[#E7E8D1] via-[#E7E8D1] to-[#DCE2CE] pt-8 pb-14 lg:pt-12 lg:pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Location Pill linked to Google Maps */}
              <a
                href={SHOWROOM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F7F0] border border-[#D5D7BE] text-xs font-semibold text-[#262422] hover:border-[#B85042] transition-colors mb-6"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#B85042]/30 flex items-center justify-center shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B85042]" />
                </span>
                <span>{SHOWROOM_SHORT} &nbsp;·&nbsp; Fast Delivery across Tamil Nadu</span>
              </a>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] font-bold text-[#262422] leading-[1.08] tracking-tight text-balance mb-5">
                Crafted for Comfort.{' '}
                <span className="italic text-[#B85042] font-semibold">Customized</span> for Your
                Style.
              </h1>

              <p className="text-base sm:text-[1.06rem] text-[#262422]/80 leading-relaxed max-w-xl mb-8">
                Timeless South Indian craftsmanship, reimagined for modern living. Built in our Madurai workshops from 100% kiln-seasoned solid teakwood &amp; Sheesham—tailored to your exact dimensions, polish, and upholstery.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="h-12 px-6 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm sm:text-base font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262422]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenCustomStudio}
                  className="h-12 px-6 rounded-xl bg-[#F7F7F0]/75 hover:bg-[#B85042] border border-[#B85042] text-[#B85042] hover:text-[#F7F7F0] text-sm sm:text-base font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85042]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Customize Furniture</span>
                </button>
              </div>
            </div>

            {/* 3-Column Craftsmanship Proof Metrics */}
            <div className="pt-6 border-t border-[#D5D7BE] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#262422] tabular-nums">
                  100%
                </p>
                <p className="text-xs text-[#262422]/70 mt-0.5">Seasoned Solid Teak</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#262422] tabular-nums">
                  10 Days
                </p>
                <p className="text-xs text-[#262422]/70 mt-0.5">Bespoke Madurai Build</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#262422] inline-flex items-center gap-1 tabular-nums">
                  <span>4.9</span>
                  <Star className="w-4 h-4 fill-[#262422] text-[#262422]" />
                </p>
                <p className="text-xs text-[#262422]/70 mt-0.5">2,400+ TN Homes</p>
              </div>
            </div>
          </div>

          {/* Right Living Room Showcase with Overlapping Floating Cards */}
          <div className="lg:col-span-6 relative pb-6 pt-3 sm:px-2">
            <div className="relative rounded-2xl overflow-hidden border-[3px] border-[#F7F7F0] shadow-xl bg-[#F7F7F0] aspect-[4/3]">
              <FurnitureVisual
                imageUrl={HERO_SHOWCASE_IMAGE}
                illustration="vaigai-sofa"
                alt="Sunlit modern Madurai living room showcasing Woodra solid teakwood 3-seater sofa"
                className="h-full w-full"
                imageClassName="h-full w-full"
                priority
              />
            </div>

            {/* Top-Right Overlapping Workshop Pill Card */}
            <a
              href={SHOWROOM_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-3 absolute -top-1 right-0 bg-[#F7F7F0] border border-[#D5D7BE] rounded-full pl-3 pr-5 py-2 shadow-lg hover:border-[#3B6E6C] transition-colors"
            >
              <span className="h-10 w-10 rounded-full bg-[#DCE5DD] text-[#3B6E6C] flex items-center justify-center shrink-0">
                <Hammer className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-xs sm:text-sm font-bold text-[#262422]">10-Day Custom Craft</p>
                <p className="text-[11px] text-[#262422]/65">
                  Direct from Madurai Workshop
                </p>
              </div>
            </a>

            {/* Bottom-Left Overlapping Featured Product Card */}
            <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-3 sm:mt-0 sm:max-w-[390px] w-full rounded-2xl bg-[#F7F7F0] border border-[#D5D7BE] p-4 shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-bold tracking-wider uppercase text-[#B85042] bg-[#B85042]/12 px-2 py-0.5 rounded mb-1">
                    Featured Bestseller
                  </span>
                  <p className="font-serif text-sm sm:text-base font-bold text-[#262422] truncate tabular-nums">
                    Vaigai Teak 3-Seater Sofa — {formatINR(28999)}
                  </p>
                  <p className="text-[11px] text-[#262422]/65 mt-0.5">
                    Available in 5 wood finishes &amp; 5 fabrics
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCustomizeFeatured}
                  className="h-9 px-4 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262422]"
                >
                  Customize
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
