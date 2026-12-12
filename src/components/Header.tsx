import { MapPin, Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { SHOWROOM_MAPS_URL } from '../data/catalog';
import { CategoryKey } from '../types/furniture';
import { ActivePage } from './Footer';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  onScrollToSection: (sectionId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  activePage: ActivePage;
  onNavigatePage: (page: ActivePage) => void;
}

const NAV_ROOMS: { label: string; category: CategoryKey }[] = [
  { label: 'Living', category: 'Living Room Furniture' },
  { label: 'Bedroom', category: 'Bed Room Furniture' },
  { label: 'Office', category: 'Office Room Furniture' },
  { label: 'Study', category: 'Study Room Furniture' },
  { label: 'Mattress', category: 'Mattress & Bedding' },
  { label: 'Dining', category: 'Kitchen & Dining Room' },
  { label: 'Utilities', category: 'Utilities & Home Organizers' },
];

export function Header({
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  onScrollToSection,
  cartCount,
  onOpenCart,
  activePage,
  onNavigatePage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleRoomClick = (category: CategoryKey) => {
    onNavigatePage('home');
    onSelectCategory(category);
    window.setTimeout(() => onScrollToSection('catalog'), 40);
    setMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Slim Terracotta Announcement Bar */}
      <div className="bg-[#B85042] text-[#F7F7F0] px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-center lg:justify-between gap-4">
          <p className="truncate">
            Free Delivery &amp; Assembly Above ₹15,000 &nbsp;|&nbsp; Custom-Made Furniture in 10 Days &nbsp;|&nbsp; Zero-Cost EMI
          </p>
          <a
            href={SHOWROOM_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F0]/15 hover:bg-[#F7F7F0]/25 px-3 py-0.5 text-[11px] text-[#F7F7F0] whitespace-nowrap shrink-0 transition-colors"
          >
            <MapPin className="w-3 h-3 shrink-0" />
            <span>Delivering across Madurai &amp; Tamil Nadu</span>
          </a>
        </div>
      </div>

      {/* Sticky Glassmorphic Alabaster Header */}
      <header className="bg-[#F7F7F0]/95 backdrop-blur-md border-b border-[#D5D7BE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2.5 xl:gap-4">
          {/* Zone 1: Brand Lockup */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6E6C] rounded-md"
          >
            <img
              src="https://res.cloudinary.com/ug4amovq/image/upload/v1796661309/Interlocking_Wood_Emblem_Logo_b23s6j.png"
              alt="Woodra Furniture Logo"
              referrerPolicy="no-referrer"
              className="h-11 w-11 sm:h-12 sm:w-12 rounded-lg object-contain shrink-0"
            />
            <div className="leading-none">
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-[0.1em] text-[#262422]">
                WOODRA
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.18em] text-[#B85042] mt-0.5">
                MADURAI
              </span>
            </div>
          </a>

          {/* Live Pill Search Bar */}
          <div className="hidden md:flex items-center relative w-40 lg:w-44 xl:w-56 shrink-0">
            <Search
              className="w-4 h-4 text-[#262422]/45 absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                if (activePage !== 'home') onNavigatePage('home');
                onSearchChange(e.target.value);
                if (e.target.value.trim().length === 1) {
                  window.setTimeout(() => onScrollToSection('catalog'), 40);
                }
              }}
              placeholder="Search sofas, cots, racks..."
              aria-label="Search furniture by name or material"
              className="w-full h-9 pl-8 pr-7 rounded-full bg-[#ECECD8] border border-[#D5D7BE] text-xs text-[#262422] placeholder:text-[#262422]/45 focus:outline-none focus:bg-[#F7F7F0] focus:border-[#3B6E6C] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 text-[#262422]/50 hover:text-[#262422]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Zone 2: Clean Single-Line Navigation Links across all 7 rooms */}
          <nav
            aria-label="Primary Furniture Categories"
            className="hidden lg:flex items-center gap-3 xl:gap-4 text-[13px] font-medium text-[#262422]"
          >
            {NAV_ROOMS.map((room) => {
              const isActive = activePage === 'home' && activeCategory === room.category;
              return (
                <button
                  key={room.category}
                  type="button"
                  onClick={() => handleRoomClick(room.category)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#B85042] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6E6C] rounded ${
                    isActive ? 'text-[#B85042] font-semibold' : 'text-[#262422]/85'
                  }`}
                >
                  {room.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#B85042]" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onScrollToSection('custom-studio')}
              className="py-1 whitespace-nowrap shrink-0 font-semibold text-[#B85042] hover:text-[#3B6E6C] inline-flex items-center gap-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6E6C] rounded"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Custom Studio</span>
            </button>
          </nav>

          {/* Zone 3: Cart Trigger & Mobile Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Toggle search"
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-full bg-[#ECECD8] border border-[#D5D7BE] text-[#262422]"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="h-10 px-4 rounded-full bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] flex items-center gap-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262422]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Cart</span>
              <span className="tabular-nums font-bold bg-[#B85042] text-[#F7F7F0] text-xs min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden h-10 w-10 flex items-center justify-center rounded-full bg-[#ECECD8] border border-[#D5D7BE] text-[#262422]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 pb-3 pt-1 bg-[#F7F7F0] border-t border-[#D5D7BE]">
            <div className="relative">
              <Search className="w-4 h-4 text-[#262422]/55 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  if (activePage !== 'home') onNavigatePage('home');
                  onSearchChange(e.target.value);
                }}
                placeholder="Search sofas, cots, racks..."
                className="w-full h-10 pl-9 pr-8 rounded-full bg-[#ECECD8] border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#262422]/55"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-4 py-3 bg-[#F7F7F0] border-t border-[#D5D7BE] flex flex-wrap gap-2">
            {NAV_ROOMS.map((room) => (
              <button
                key={room.category}
                type="button"
                onClick={() => handleRoomClick(room.category)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activePage === 'home' && activeCategory === room.category
                    ? 'bg-[#B85042] text-[#F7F7F0]'
                    : 'bg-[#E7E8D1] text-[#262422]'
                }`}
              >
                {room.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                onScrollToSection('custom-studio');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 rounded-lg text-sm font-semibold bg-[#3B6E6C] text-[#F7F7F0]"
            >
              Custom Studio
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigatePage('about');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 rounded-lg text-sm font-medium bg-[#ECECD8] text-[#262422]"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigatePage('contact');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 rounded-lg text-sm font-medium bg-[#ECECD8] text-[#262422]"
            >
              Contact Us
            </button>
          </div>
        )}
      </header>
    </div>
  );
}
