import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import {
  ROOM_CATEGORIES,
  SHOWROOM_ADDRESS,
  SHOWROOM_EMAIL,
  SHOWROOM_GMAIL_URL,
  SHOWROOM_MAPS_URL,
} from '../data/catalog';
import { CategoryKey } from '../types/furniture';

export type ActivePage = 'home' | 'about' | 'contact';

interface FooterProps {
  onSelectCategory: (cat: CategoryKey) => void;
  onScrollToSection: (id: string) => void;
  onNavigatePage: (page: ActivePage) => void;
}

export function Footer({
  onSelectCategory,
  onScrollToSection,
  onNavigatePage,
}: FooterProps) {
  const handleCategoryLink = (cat: CategoryKey) => {
    onNavigatePage('home');
    onSelectCategory(cat);
    window.setTimeout(() => onScrollToSection('catalog'), 50);
  };

  return (
    <footer className="bg-[#262422] text-[#E7E8D1] pt-10 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Woodra Logo Left & Social Icon Circles Right */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-[#E7E8D1]/15">
          <button
            type="button"
            onClick={() => {
              onNavigatePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A7BEAE] rounded-xl"
            aria-label="Woodra Furniture Home"
          >
            <img
              src="https://res.cloudinary.com/ug4amovq/image/upload/v1796661315/Gemini_Generated_Image_xtjpjcxtjpjcxtjp_tdqahh.png"
              alt="Woodra Furniture Logo"
              referrerPolicy="no-referrer"
              className="h-28 sm:h-32 w-auto rounded-xl object-contain shadow-md"
            />
          </button>

          <div className="flex items-center gap-3">
            <a
              href={SHOWROOM_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Woodra Furniture Facebook"
              className="h-10 w-10 rounded-full border border-[#E7E8D1]/30 hover:border-[#A7BEAE] hover:bg-[#E7E8D1]/10 text-[#E7E8D1] flex items-center justify-center transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={SHOWROOM_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Woodra Furniture Instagram"
              className="h-10 w-10 rounded-full border border-[#E7E8D1]/30 hover:border-[#B85042] hover:bg-[#E7E8D1]/10 text-[#E7E8D1] flex items-center justify-center transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={SHOWROOM_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Woodra Furniture YouTube"
              className="h-10 w-10 rounded-full border border-[#E7E8D1]/30 hover:border-[#A7BEAE] hover:bg-[#E7E8D1]/10 text-[#E7E8D1] flex items-center justify-center transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4-Column Bottom Links Grid matching reference structure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-b border-[#E7E8D1]/15">
          {/* Column 1: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#F7F7F0]">Quick Links</h3>
            <ul className="space-y-2 text-sm text-[#E7E8D1]/75">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home')}
                  className="hover:text-[#F7F7F0] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="hover:text-[#F7F7F0] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="hover:text-[#F7F7F0] transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('custom-studio')}
                  className="text-[#A7BEAE] hover:text-[#F7F7F0] font-medium transition-colors"
                >
                  Custom Style Studio
                </button>
              </li>
              <li className="pt-1 text-xs text-[#A7BEAE]">
                Promo Code: <span className="font-bold text-[#F7F7F0]">VISIONORA</span> (10% Off)
              </li>
            </ul>
          </div>

          {/* Column 2: Quick Contact */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#F7F7F0]">Quick Contact</h3>
            <div className="space-y-2.5 text-sm text-[#E7E8D1]/80">
              <p className="flex items-center gap-2.5 tabular-nums whitespace-nowrap">
                <Phone className="w-4 h-4 text-[#A7BEAE] shrink-0" />
                <span>
                  <a
                    href="tel:+914522584910"
                    className="hover:text-[#F7F7F0] underline-offset-4 hover:underline transition-colors"
                  >
                    +91 452 258 4910
                  </a>
                  {' · '}
                  <a
                    href="tel:+919842177420"
                    className="hover:text-[#F7F7F0] underline-offset-4 hover:underline transition-colors"
                  >
                    +91 98421 77420
                  </a>
                </span>
              </p>
              <a
                href={SHOWROOM_GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#F7F7F0] underline-offset-4 hover:underline transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B85042] shrink-0" />
                <span>{SHOWROOM_EMAIL}</span>
              </a>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Clock className="w-4 h-4 text-[#A7BEAE] shrink-0" />
                <span>Open Daily: 10:00 AM – 9:00 PM</span>
              </p>
            </div>
          </div>

          {/* Column 3: Address */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#F7F7F0]">Address</h3>
            <div className="space-y-2.5 text-sm text-[#E7E8D1]/80">
              <a
                href={SHOWROOM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#F7F7F0] underline-offset-4 hover:underline transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#B85042] shrink-0 mt-0.5" />
                <span>{SHOWROOM_ADDRESS}</span>
              </a>
              <p className="text-xs text-[#E7E8D1]/65 leading-relaxed">
                Click the address above to open directions directly in Google Maps.
              </p>
            </div>
          </div>

          {/* Column 4: Collections / Resource */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-[#F7F7F0]">Collections</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#E7E8D1]/75">
              {ROOM_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => handleCategoryLink(cat)}
                    className="hover:text-[#F7F7F0] text-left transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E7E8D1]/60">
          <p>© {new Date().getFullYear()} Woodra Furniture Madurai. Handcrafted in Tamil Nadu.</p>
          <p>Free Doorstep Delivery Above ₹15,000 &amp; 5-Year Structural Warranty</p>
        </div>
      </div>
    </footer>
  );
}
