import { useEffect, useRef, useState } from 'react';
import { IllustrationKind, SizeTierId } from '../types/furniture';

interface FurnitureVisualProps {
  imageUrl?: string;
  illustration: IllustrationKind;
  alt: string;
  woodHex?: string;
  upholsteryHex?: string;
  className?: string;
  imageClassName?: string;
  imageFilterClass?: string;
  priority?: boolean;
}

export interface ArchitecturalPreviewProps {
  illustration: IllustrationKind;
  woodHex?: string;
  grainHex?: string;
  upholsteryHex?: string;
  weaveHex?: string;
  designStyleId?: string;
  sizeTierId?: SizeTierId;
  lengthFt?: number;
  widthFt?: number;
  baseLengthFt?: number;
  baseWidthFt?: number;
  addOnIds?: string[];
}

export function ArchitecturalFurnitureSvg({
  illustration,
  woodHex = '#B58246',
  grainHex = '#8E602D',
  upholsteryHex = '#DDD7C1',
  weaveHex = '#BDB59B',
  designStyleId = 'modern-minimalist',
  sizeTierId = 'standard',
  lengthFt = 6.5,
  widthFt = 2.8,
  baseLengthFt = 6.5,
  baseWidthFt = 2.8,
  addOnIds = [],
}: ArchitecturalPreviewProps) {
  const stroke = '#262422';
  const brass = '#D4AF37';
  const hasBrassInlay = addOnIds.includes('brass-inlay');
  const hasHydraulic = addOnIds.includes('hydraulic-storage');
  const hasExtraCushions = addOnIds.includes('extra-cushions');

  // Compute live architectural scale factor from size tier or custom dimensions
  let scaleX = 1;
  let scaleY = 1;
  if (sizeTierId === 'compact') {
    scaleX = 0.89;
    scaleY = 0.94;
  } else if (sizeTierId === 'king') {
    scaleX = 1.11;
    scaleY = 1.05;
  } else if (sizeTierId === 'custom') {
    const lRatio = lengthFt / Math.max(1, baseLengthFt);
    const wRatio = widthFt / Math.max(1, baseWidthFt);
    scaleX = Math.max(0.84, Math.min(1.15, lRatio));
    scaleY = Math.max(0.88, Math.min(1.1, (lRatio + wRatio) / 2));
  }

  const displayLength =
    sizeTierId === 'compact'
      ? (baseLengthFt * 0.9).toFixed(1)
      : sizeTierId === 'king'
        ? (baseLengthFt * 1.18).toFixed(1)
        : sizeTierId === 'custom'
          ? lengthFt.toFixed(1)
          : baseLengthFt.toFixed(1);

  const displayWidth =
    sizeTierId === 'compact'
      ? (baseWidthFt * 0.92).toFixed(1)
      : sizeTierId === 'king'
        ? (baseWidthFt * 1.15).toFixed(1)
        : sizeTierId === 'custom'
          ? widthFt.toFixed(1)
          : baseWidthFt.toFixed(1);

  const isChettinad = designStyleId === 'chettinad-carved';
  const isRattan = designStyleId === 'boho-rattan';
  const isMidCentury = designStyleId === 'mid-century';

  const legSpread = isMidCentury ? 8 : 0;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F4F3E8] flex items-center justify-center p-4">
      {/* Subtle Architectural Drafting Grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="woodra-draft-grid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#D5D7BE"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#woodra-draft-grid)" />
      </svg>

      <svg
        viewBox="0 0 340 236"
        className="relative z-10 h-full w-full max-h-[220px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Architectural custom preview of ${illustration}`}
      >
        <defs>
          {/* Dynamic Wood Grain Pattern */}
          <pattern
            id="wood-grain-pattern"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(8)"
          >
            <rect width="16" height="16" fill={woodHex} />
            <path
              d="M0 4 Q8 2 16 4 M0 11 Q8 13 16 11"
              stroke={grainHex}
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
          </pattern>

          {/* Dynamic Upholstery Weave Pattern */}
          <pattern
            id="fabric-weave-pattern"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <rect width="8" height="8" fill={upholsteryHex} />
            <path
              d="M0 4H8M4 0V8"
              stroke={weaveHex}
              strokeWidth="0.7"
              strokeOpacity="0.4"
            />
          </pattern>

          {/* Boho Rattan Cane Pattern */}
          <pattern
            id="rattan-cane-pattern"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <rect width="10" height="10" fill="#E6D2A6" />
            <path
              d="M0 5H10M5 0V10M0 0L10 10M10 0L0 10"
              stroke="#A98B55"
              strokeWidth="0.8"
              strokeOpacity="0.55"
            />
          </pattern>
        </defs>

        {/* Scaled Furniture Group */}
        <g
          style={{
            transform: `translate(170px, 128px) scale(${scaleX}, ${scaleY}) translate(-170px, -128px)`,
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Ground Shadow */}
          <ellipse cx="170" cy="188" rx="116" ry="11" fill="#262422" fillOpacity="0.09" />

          {(illustration === 'vaigai-sofa' || illustration === 'bespoke-custom') && (
            <g>
              {/* Legs */}
              <path
                d={`M68 156L${62 - legSpread} 184M272 156L${278 + legSpread} 184M170 156V182`}
                stroke={woodHex}
                strokeWidth={isChettinad ? '9' : '7'}
                strokeLinecap="round"
              />
              {isChettinad && (
                <>
                  <circle cx="66" cy="168" r="4.5" fill={woodHex} stroke={stroke} strokeWidth="1" />
                  <circle cx="274" cy="168" r="4.5" fill={woodHex} stroke={stroke} strokeWidth="1" />
                </>
              )}
              {/* Wood Base Rail */}
              <rect
                x="56"
                y="140"
                width="228"
                height={hasHydraulic ? '22' : '16'}
                rx="4"
                fill="url(#wood-grain-pattern)"
                stroke={stroke}
                strokeWidth="1.5"
              />
              {hasBrassInlay && (
                <line
                  x1="64"
                  y1="148"
                  x2="276"
                  y2="148"
                  stroke={brass}
                  strokeWidth="2"
                  strokeDasharray="10 4"
                />
              )}
              {hasHydraulic && (
                <path
                  d="M148 152H192M164 147L170 142L176 147"
                  stroke={stroke}
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              )}
              {/* Backrest Cushions */}
              <rect x="68" y="68" width="66" height="52" rx={isMidCentury ? '11' : '7'} fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="137" y="68" width="66" height="52" rx={isMidCentury ? '11' : '7'} fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="206" y="68" width="66" height="52" rx={isMidCentury ? '11' : '7'} fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              {/* Chettinad Carved Top Crown */}
              {isChettinad && (
                <path
                  d="M72 68C110 52 230 52 268 68"
                  stroke={woodHex}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              )}
              {/* Seat Cushions */}
              <rect x="66" y="116" width="68" height="24" rx="5" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="136" y="116" width="68" height="24" rx="5" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="206" y="116" width="68" height="24" rx="5" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              {/* Armrests (Rattan cane inlay when Boho Rattan selected) */}
              <rect
                x="49"
                y="94"
                width="18"
                height="56"
                rx={isMidCentury ? '8' : '4'}
                fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'}
                stroke={woodHex}
                strokeWidth="2"
              />
              <rect
                x="273"
                y="94"
                width="18"
                height="56"
                rx={isMidCentury ? '8' : '4'}
                fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'}
                stroke={woodHex}
                strokeWidth="2"
              />
              {/* Throw Pillows */}
              <rect x="76" y="92" width="24" height="24" rx="4" fill="#B85042" stroke={stroke} strokeWidth="1.2" transform="rotate(-7 76 92)" />
              {hasExtraCushions && (
                <>
                  <rect x="236" y="90" width="24" height="24" rx="4" fill="#3B6E6C" stroke={stroke} strokeWidth="1.2" transform="rotate(8 236 90)" />
                  <rect x="158" y="96" width="24" height="20" rx="4" fill="#D4AF37" stroke={stroke} strokeWidth="1.2" />
                </>
              )}
            </g>
          )}

          {illustration === 'madurai-l-sofa' && (
            <g>
              <path
                d={`M54 156L${50 - legSpread} 182M286 156L${290 + legSpread} 182M194 168V184M282 168V184`}
                stroke={woodHex}
                strokeWidth={isChettinad ? '8' : '6'}
                strokeLinecap="round"
              />
              <rect x="48" y="142" width="244" height="14" rx="3" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.5" />
              {hasBrassInlay && (
                <line x1="56" y1="149" x2="284" y2="149" stroke={brass} strokeWidth="2" strokeDasharray="8 4" />
              )}
              <rect x="54" y="72" width="76" height="48" rx={isMidCentury ? '10' : '6'} fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="132" y="72" width="76" height="48" rx={isMidCentury ? '10' : '6'} fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="210" y="72" width="74" height="48" rx={isMidCentury ? '10' : '6'} fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              {isChettinad && (
                <path d="M58 72C115 56 225 56 280 72" stroke={woodHex} strokeWidth="5.5" strokeLinecap="round" />
              )}
              <rect x="54" y="118" width="76" height="24" rx="5" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="132" y="118" width="76" height="24" rx="5" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="208" y="118" width="78" height="50" rx="6" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="208" y="162" width="78" height="10" rx="2" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.4" />
              <rect x="40" y="96" width="14" height="56" rx="4" fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'} stroke={woodHex} strokeWidth="2" />
              <rect x="284" y="96" width="14" height="56" rx="4" fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'} stroke={woodHex} strokeWidth="2" />
              <rect x="62" y="92" width="24" height="22" rx="4" fill="#B85042" stroke={stroke} strokeWidth="1.2" />
              <rect x="244" y="94" width="24" height="22" rx="4" fill="#3B6E6C" stroke={stroke} strokeWidth="1.2" />
              {hasExtraCushions && (
                <rect x="148" y="94" width="24" height="22" rx="4" fill="#D4AF37" stroke={stroke} strokeWidth="1.2" />
              )}
              {hasHydraulic && (
                <path d="M236 167H258" stroke={brass} strokeWidth="2" strokeLinecap="round" />
              )}
            </g>
          )}

          {(illustration === 'chettinad-king-cot' || illustration === 'aruvi-queen-bed') && (
            <g>
              {/* Headboard */}
              <rect x="66" y="42" width="208" height="82" rx={isMidCentury ? '10' : '4'} fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.5" />
              {isChettinad && (
                <>
                  <path d="M132 42C150 24 190 24 208 42" fill={woodHex} stroke={stroke} strokeWidth="1.5" />
                  <circle cx="170" cy="34" r="3" fill={brass} />
                </>
              )}
              {isRattan ? (
                <rect x="82" y="54" width="176" height="46" rx="4" fill="url(#rattan-cane-pattern)" stroke={stroke} strokeWidth="1.2" />
              ) : illustration === 'chettinad-king-cot' || isChettinad ? (
                <>
                  <rect x="80" y="54" width="54" height="40" rx="2" fill="#262422" fillOpacity="0.14" stroke={hasBrassInlay ? brass : stroke} strokeWidth="1.2" />
                  <rect x="143" y="54" width="54" height="40" rx="2" fill="#262422" fillOpacity="0.14" stroke={hasBrassInlay ? brass : stroke} strokeWidth="1.2" />
                  <rect x="206" y="54" width="54" height="40" rx="2" fill="#262422" fillOpacity="0.14" stroke={hasBrassInlay ? brass : stroke} strokeWidth="1.2" />
                </>
              ) : (
                <rect x="84" y="56" width="172" height="46" rx="6" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.2" />
              )}
              {/* Pillows */}
              <rect x="86" y="96" width="76" height="26" rx="6" fill="#F7F7F0" stroke={stroke} strokeWidth="1.3" />
              <rect x="178" y="96" width="76" height="26" rx="6" fill="#F7F7F0" stroke={stroke} strokeWidth="1.3" />
              {hasExtraCushions && (
                <>
                  <rect x="104" y="102" width="40" height="18" rx="4" fill="#B85042" stroke={stroke} strokeWidth="1.1" />
                  <rect x="196" y="102" width="40" height="18" rx="4" fill="#3B6E6C" stroke={stroke} strokeWidth="1.1" />
                </>
              )}
              {/* Mattress */}
              <rect x="62" y="118" width="216" height="30" rx="5" fill="#F7F7F0" stroke={stroke} strokeWidth="1.5" />
              <rect x="62" y="130" width="216" height="18" rx="3" fill="url(#fabric-weave-pattern)" fillOpacity="0.7" stroke={stroke} strokeWidth="1.2" />
              {/* Box / Hydraulic Frame */}
              <rect x="58" y="148" width="224" height={hasHydraulic ? '28' : '22'} rx="3" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.5" />
              {hasBrassInlay && (
                <line x1="68" y1="160" x2="272" y2="160" stroke={brass} strokeWidth="2" />
              )}
              {hasHydraulic && (
                <path d="M150 162H190M165 156L170 151L175 156" stroke={brass} strokeWidth="1.6" strokeLinecap="round" />
              )}
              <path
                d={`M66 172L${66 - legSpread} 184M274 172L${274 + legSpread} 184`}
                stroke={woodHex}
                strokeWidth="8"
                strokeLinecap="round"
              />
            </g>
          )}

          {(illustration === 'kaveri-dining-set' || illustration === 'palani-dining-table') && (
            <g>
              <rect x="96" y="54" width="38" height="48" rx={isMidCentury ? '8' : '3'} fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'} stroke={woodHex} strokeWidth="2" />
              <rect x="206" y="54" width="38" height="48" rx={isMidCentury ? '8' : '3'} fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'} stroke={woodHex} strokeWidth="2" />
              <path
                d={`M84 106L${78 - legSpread} 180M256 106L${262 + legSpread} 180M110 106V174M230 106V174`}
                stroke={woodHex}
                strokeWidth={isChettinad ? '9' : '7'}
                strokeLinecap="round"
              />
              <rect x="66" y="96" width="208" height="14" rx="4" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.5" />
              {hasBrassInlay && (
                <line x1="76" y1="103" x2="264" y2="103" stroke={brass} strokeWidth="2" strokeDasharray="12 4" />
              )}
              <path d="M152 96C152 87 188 87 188 96H152Z" fill="#B85042" stroke={stroke} strokeWidth="1.3" />
              {/* Side Chairs */}
              <rect x="46" y="88" width="10" height="88" rx="3" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.4" />
              <rect x="48" y="128" width="42" height="10" rx="3" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.4" />
              <path d="M84 138V178" stroke={woodHex} strokeWidth="6" strokeLinecap="round" />
              <rect x="284" y="88" width="10" height="88" rx="3" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.4" />
              <rect x="250" y="128" width="42" height="10" rx="3" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.4" />
              <path d="M256 138V178" stroke={woodHex} strokeWidth="6" strokeLinecap="round" />
            </g>
          )}

          {illustration === 'meenakshi-office-chair' && (
            <g>
              <path d="M170 140V166M170 166L124 180M170 166L216 180M170 166V182" stroke="#262422" strokeWidth="5" strokeLinecap="round" />
              <circle cx="124" cy="182" r="5" fill="#262422" />
              <circle cx="170" cy="184" r="5" fill="#262422" />
              <circle cx="216" cy="182" r="5" fill="#262422" />
              <rect x="118" y="122" width="104" height="18" rx="6" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="126" y="46" width="88" height="68" rx={isMidCentury ? '18' : '12'} fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="136" y="56" width="68" height="48" rx="8" fill={isRattan || designStyleId !== 'modern-minimalist' ? 'url(#rattan-cane-pattern)' : 'url(#fabric-weave-pattern)'} stroke={stroke} strokeWidth="1.2" />
              <path d="M114 102H128V128M226 102H212V128" stroke={woodHex} strokeWidth="7" strokeLinecap="round" />
              {hasBrassInlay && (
                <circle cx="170" cy="152" r="4" fill={brass} stroke={stroke} strokeWidth="1" />
              )}
              {hasExtraCushions && (
                <rect x="142" y="102" width="56" height="18" rx="4" fill="#B85042" stroke={stroke} strokeWidth="1.2" />
              )}
            </g>
          )}

          {illustration === 'teppakulam-study-desk' && (
            <g>
              <path
                d={`M70 112L${62 - legSpread} 182M270 112L${278 + legSpread} 182`}
                stroke={woodHex}
                strokeWidth={isChettinad ? '10' : '8'}
                strokeLinecap="round"
              />
              <rect x="56" y="84" width="228" height="12" rx="3" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.5" />
              <rect x="62" y="96" width="106" height="24" rx="2" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.4" />
              <rect x="172" y="96" width="106" height="24" rx="2" fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'} stroke={stroke} strokeWidth="1.4" />
              <line x1="104" y1="108" x2="126" y2="108" stroke={brass} strokeWidth="3" strokeLinecap="round" />
              <line x1="214" y1="108" x2="236" y2="108" stroke={brass} strokeWidth="3" strokeLinecap="round" />
              {hasBrassInlay && (
                <line x1="60" y1="90" x2="280" y2="90" stroke={brass} strokeWidth="1.8" />
              )}
              <rect x="138" y="62" width="64" height="22" rx="2" fill="#3B6E6C" stroke={stroke} strokeWidth="1.3" />
            </g>
          )}

          {illustration === 'nila-sliding-wardrobe' && (
            <g>
              <rect x="84" y="34" width="172" height="148" rx="4" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.6" />
              {isChettinad && (
                <path d="M78 34H262L254 24H86L78 34Z" fill={woodHex} stroke={stroke} strokeWidth="1.4" />
              )}
              <rect x="92" y="42" width="50" height="132" rx="2" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.2" />
              <rect
                x="145"
                y="42"
                width="50"
                height="132"
                rx="2"
                fill={isRattan ? 'url(#rattan-cane-pattern)' : 'url(#wood-grain-pattern)'}
                stroke={stroke}
                strokeWidth="1.2"
              />
              <rect x="198" y="42" width="50" height="132" rx="2" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.2" />
              <line x1="134" y1="92" x2="134" y2="124" stroke={hasBrassInlay ? brass : stroke} strokeWidth="3" strokeLinecap="round" />
              <line x1="153" y1="92" x2="153" y2="124" stroke={hasBrassInlay ? brass : stroke} strokeWidth="3" strokeLinecap="round" />
              <line x1="206" y1="92" x2="206" y2="124" stroke={hasBrassInlay ? brass : stroke} strokeWidth="3" strokeLinecap="round" />
              {hasBrassInlay && (
                <rect x="88" y="38" width="164" height="140" rx="2" stroke={brass} strokeWidth="1.2" strokeDasharray="6 4" />
              )}
            </g>
          )}

          {illustration === 'kodaikanal-rattan-chair' && (
            <g>
              <path
                d={`M108 124L${94 - legSpread} 182M232 124L${246 + legSpread} 182M122 138L116 180M218 138L224 180`}
                stroke={woodHex}
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M114 52C114 42 226 42 226 52L234 114H106L114 52Z"
                fill={designStyleId === 'modern-minimalist' ? 'url(#wood-grain-pattern)' : 'url(#rattan-cane-pattern)'}
                stroke={woodHex}
                strokeWidth="5"
              />
              {isChettinad && (
                <path d="M134 45C154 32 186 32 206 45" stroke={woodHex} strokeWidth="5" strokeLinecap="round" />
              )}
              <rect x="100" y="114" width="140" height="22" rx="8" fill="url(#fabric-weave-pattern)" stroke={stroke} strokeWidth="1.5" />
              <path d="M94 96H114M226 96H246" stroke={woodHex} strokeWidth="9" strokeLinecap="round" />
              {hasExtraCushions && (
                <rect x="122" y="88" width="28" height="26" rx="4" fill="#B85042" stroke={stroke} strokeWidth="1.2" transform="rotate(-6 122 88)" />
              )}
              {hasBrassInlay && (
                <circle cx="110" cy="126" r="3" fill={brass} />
              )}
            </g>
          )}

          {illustration === 'marudham-tv-unit' && (
            <g>
              <path d={`M72 154L${66 - legSpread} 180M268 154L${274 + legSpread} 180M170 154V178`} stroke={brass} strokeWidth="5" strokeLinecap="round" />
              <rect x="54" y="106" width="232" height="48" rx="4" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.6" />
              <rect x="62" y="114" width="66" height="32" rx="2" fill={isRattan ? 'url(#rattan-cane-pattern)' : '#262422'} fillOpacity={isRattan ? '1' : '0.14'} stroke={stroke} strokeWidth="1.1" />
              <rect x="212" y="114" width="66" height="32" rx="2" fill={isRattan ? 'url(#rattan-cane-pattern)' : '#262422'} fillOpacity={isRattan ? '1' : '0.14'} stroke={stroke} strokeWidth="1.1" />
              <rect x="134" y="114" width="72" height="14" rx="1" fill="#262422" fillOpacity="0.2" />
              <rect x="134" y="132" width="72" height="14" rx="1" fill="#262422" fillOpacity="0.2" />
              {hasBrassInlay && (
                <line x1="58" y1="110" x2="282" y2="110" stroke={brass} strokeWidth="1.8" />
              )}
              <rect x="104" y="42" width="132" height="52" rx="3" fill="#262422" stroke={stroke} strokeWidth="1.4" />
              <rect x="110" y="48" width="120" height="40" rx="1" fill="#3B6E6C" fillOpacity="0.35" />
            </g>
          )}

          {illustration === 'podhigai-pooja-mandapam' && (
            <g>
              <path d="M170 28L202 50H138L170 28Z" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.5" />
              <circle cx="170" cy="24" r="4" fill={brass} stroke={stroke} strokeWidth="1.1" />
              <rect x="114" y="50" width="112" height="86" rx="3" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.6" />
              <rect x="128" y="62" width="84" height="68" rx="2" fill={isRattan ? 'url(#rattan-cane-pattern)' : '#F7F7F0'} stroke={stroke} strokeWidth="1.2" />
              <line x1="170" y1="62" x2="170" y2="82" stroke={brass} strokeWidth="2" />
              <path d="M163 82H177L174 90H166L163 82Z" fill={brass} />
              <ellipse cx="170" cy="120" rx="12" ry="4" fill="#B85042" />
              <rect x="106" y="136" width="128" height="42" rx="3" fill="url(#wood-grain-pattern)" stroke={stroke} strokeWidth="1.6" />
              <line x1="170" y1="136" x2="170" y2="178" stroke={stroke} strokeWidth="1.3" />
              <circle cx="162" cy="156" r="2.5" fill={brass} />
              <circle cx="178" cy="156" r="2.5" fill={brass} />
              {hasBrassInlay && (
                <rect x="110" y="140" width="120" height="34" rx="2" stroke={brass} strokeWidth="1.2" />
              )}
            </g>
          )}

          {illustration === 'teak-shoe-rack' && (
            <g>
              {/* Legs */}
              <path
                d={`M68 168L${62 - legSpread} 184M272 168L${278 + legSpread} 184M170 168V182`}
                stroke={woodHex}
                strokeWidth={isChettinad ? '8' : '6'}
                strokeLinecap="round"
              />
              {/* Cushioned Foyer Seat Pad */}
              <rect
                x="56"
                y="54"
                width="228"
                height="16"
                rx="6"
                fill="url(#fabric-weave-pattern)"
                stroke={stroke}
                strokeWidth="1.5"
              />
              {hasExtraCushions && (
                <rect
                  x="68"
                  y="36"
                  width="34"
                  height="18"
                  rx="4"
                  fill="#B85042"
                  stroke={stroke}
                  strokeWidth="1.2"
                  transform="rotate(-5 68 36)"
                />
              )}
              {/* Main Shoe Rack Carcass */}
              <rect
                x="52"
                y="70"
                width="236"
                height="98"
                rx="4"
                fill="url(#wood-grain-pattern)"
                stroke={stroke}
                strokeWidth="1.6"
              />
              {isChettinad && (
                <path d="M48 70H292" stroke={woodHex} strokeWidth="5" strokeLinecap="round" />
              )}
              {hasBrassInlay && (
                <rect
                  x="56"
                  y="74"
                  width="228"
                  height="90"
                  rx="2"
                  stroke={brass}
                  strokeWidth="1.2"
                  strokeDasharray="6 4"
                />
              )}
              {/* 6 Total Compartments (3 columns × 2 rows) */}
              {[0, 1].map((row) =>
                [0, 1, 2].map((col) => {
                  const x = 60 + col * 74;
                  const y = 78 + row * 43;
                  return (
                    <g key={`comp-${row}-${col}`}>
                      <rect
                        x={x}
                        y={y}
                        width="70"
                        height="38"
                        rx="2"
                        fill={isRattan ? 'url(#rattan-cane-pattern)' : '#262422'}
                        fillOpacity={isRattan ? '1' : '0.12'}
                        stroke={stroke}
                        strokeWidth="1.2"
                      />
                      {/* Ventilated Louver Slats */}
                      <line x1={x + 10} y1={y + 12} x2={x + 60} y2={y + 12} stroke={stroke} strokeOpacity="0.45" strokeWidth="1.1" />
                      <line x1={x + 10} y1={y + 20} x2={x + 60} y2={y + 20} stroke={stroke} strokeOpacity="0.45" strokeWidth="1.1" />
                      <line x1={x + 10} y1={y + 28} x2={x + 60} y2={y + 28} stroke={stroke} strokeOpacity="0.45" strokeWidth="1.1" />
                      {/* Brass Compartment Knob */}
                      <circle cx={x + 35} cy={y + 6} r="2.2" fill={brass} stroke={stroke} strokeWidth="0.8" />
                    </g>
                  );
                }),
              )}
            </g>
          )}
        </g>

        {/* Architectural Dimension Callout Lines (Live Length × Width in ft) */}
        <g stroke="#3B6E6C" strokeWidth="1" strokeDasharray="3 2">
          <line x1="54" y1="208" x2="286" y2="208" />
          <line x1="54" y1="202" x2="54" y2="214" strokeDasharray="none" />
          <line x1="286" y1="202" x2="286" y2="214" strokeDasharray="none" />

          <line x1="22" y1="44" x2="22" y2="184" />
          <line x1="17" y1="44" x2="27" y2="44" strokeDasharray="none" />
          <line x1="17" y1="184" x2="27" y2="184" strokeDasharray="none" />
        </g>

        <rect x="128" y="198" width="84" height="19" rx="4" fill="#F7F7F0" stroke="#D5D7BE" />
        <text
          x="170"
          y="211"
          textAnchor="middle"
          fill="#262422"
          fontSize="10"
          fontWeight="600"
        >
          {displayLength} ft L
        </text>

        <rect x="4" y="104" width="38" height="18" rx="4" fill="#F7F7F0" stroke="#D5D7BE" />
        <text
          x="23"
          y="116"
          textAnchor="middle"
          fill="#262422"
          fontSize="9"
          fontWeight="600"
        >
          {displayWidth} ft
        </text>
      </svg>
    </div>
  );
}

export function FurnitureVisual({
  imageUrl,
  illustration,
  alt,
  woodHex,
  upholsteryHex,
  className = '',
  imageClassName = '',
  imageFilterClass = '',
  priority = false,
}: FurnitureVisualProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [imageUrl]);

  if (!imageUrl || failed) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <ArchitecturalFurnitureSvg
          illustration={illustration}
          woodHex={woodHex}
          upholsteryHex={upholsteryHex}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEFD9] ${className}`}>
      {!loaded && (
        <div
          className="skeleton-shimmer absolute inset-0 z-10"
          aria-hidden="true"
        />
      )}
      <img
        ref={imgRef}
        src={imageUrl}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'low'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-all duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imageFilterClass} ${imageClassName}`}
      />
    </div>
  );
}
