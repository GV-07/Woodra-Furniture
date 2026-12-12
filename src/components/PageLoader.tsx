import { useState } from 'react';

interface PageLoaderProps {
  visible: boolean;
  fadingOut: boolean;
}

export const WOODRA_LOADING_LOGO =
  'https://res.cloudinary.com/ug4amovq/image/upload/v1796661309/Interlocking_Wood_Emblem_Logo_b23s6j.png';

export function PageLoader({ visible, fadingOut }: PageLoaderProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Woodra Furniture"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#E7E8D1] transition-opacity duration-250 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="relative h-28 w-28 sm:h-32 sm:w-32 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-4 border-[#D5D7BE] border-t-[#B85042] border-r-[#3B6E6C] animate-spin"
          />
          <div className="h-22 w-22 sm:h-24 sm:w-24 rounded-full bg-[#F7F7F0] border border-[#D5D7BE] shadow-md flex items-center justify-center p-2.5 overflow-hidden">
            {logoFailed ? (
              <span className="font-serif text-3xl font-bold text-[#B85042]">W</span>
            ) : (
              <img
                src={WOODRA_LOADING_LOGO}
                alt="Woodra Furniture Logo"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-full w-full object-contain rounded-lg"
              />
            )}
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-serif text-2xl font-bold tracking-[0.14em] text-[#262422]">
            WOODRA
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B85042]">
            Madurai Solid Teak &amp; Custom Craft
          </p>
        </div>
      </div>
    </div>
  );
}
