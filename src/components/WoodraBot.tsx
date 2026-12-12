import {
  ArrowRight,
  Camera,
  Check,
  ImagePlus,
  Palette,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ChangeEvent,
  DragEvent,
  FormEvent,
  KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  PRODUCTS,
  UPHOLSTERY_OPTIONS,
  WOOD_FINISHES,
  formatINR,
} from '../data/catalog';
import { Product } from '../types/furniture';
import { FurnitureVisual } from './FurnitureVisual';

export const WOODRA_BOT_LOGO =
  'https://res.cloudinary.com/ug4amovq/image/upload/v1796661309/Interlocking_Wood_Emblem_Logo_b23s6j.png';

interface ColorSwatch {
  name: string;
  hex: string;
}

interface ColorCombinationSuggestion {
  title: string;
  woodFinishId: string;
  upholsteryId: string;
  wallOrAccentHint: string;
  swatches: ColorSwatch[];
}

interface SuggestedProductItem {
  productId: string;
  productName: string;
  reason: string;
}

interface WoodraApiResponse {
  reply: string;
  roomAssessment?: string;
  colorCombinations: ColorCombinationSuggestion[];
  suggestedProducts: SuggestedProductItem[];
  followUpPrompts: string[];
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  imageDataUrl?: string;
  roomAssessment?: string;
  colorCombinations?: ColorCombinationSuggestion[];
  suggestedProducts?: SuggestedProductItem[];
  followUpPrompts?: string[];
  isError?: boolean;
}

interface WoodraBotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddToCart: (product: Product) => void;
  onCustomizeWithColors: (
    product: Product,
    woodFinishId?: string,
    upholsteryId?: string,
  ) => void;
  onViewProductInCatalog: (product: Product) => void;
}

const STARTER_PROMPTS = [
  'Best wood & fabric color combo for cream walls',
  'Suggest sofa & dining colors for warm marble floors',
  'Best space-saving furniture for a compact bedroom',
  'Modern steel & walnut pairings for a home office',
];

async function prepareUploadImage(
  file: File,
): Promise<{ dataUrl: string; base64: string; mimeType: string }> {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    throw new Error('Please upload a JPG, PNG, or WebP photo of your room.');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode the selected image.'));
      img.onload = () => {
        const maxSide = 768;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          const base64 = rawUrl.replace(/^data:[^;]+;base64,/, '');
          resolve({ dataUrl: rawUrl, base64, mimeType: file.type });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const outputMime = 'image/jpeg';
        const optimizedUrl = canvas.toDataURL(outputMime, 0.78);
        const base64 = optimizedUrl.replace(/^data:[^;]+;base64,/, '');
        resolve({ dataUrl: optimizedUrl, base64, mimeType: outputMime });
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

function normalizeQueryKey(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^\w\s₹]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const edgeResponseCache = new Map<string, WoodraApiResponse>();
const edgeInFlightRequests = new Map<string, Promise<WoodraApiResponse>>();

async function fetchEdgeCachedWoodraQuery(
  query: string,
  signal?: AbortSignal,
): Promise<WoodraApiResponse> {
  const key = normalizeQueryKey(query);
  const cached = edgeResponseCache.get(key);
  if (cached) {
    return cached;
  }

  const inFlight = edgeInFlightRequests.get(key);
  if (inFlight && !signal) {
    return inFlight;
  }

  const reqPromise = (async () => {
    const res = await fetch(
      `/api/woodra-bot/query?q=${encodeURIComponent(query.trim())}`,
      {
        method: 'GET',
        signal,
      },
    );
    const payload = (await res.json()) as WoodraApiResponse & { error?: string };
    if (!res.ok) {
      throw new Error(payload.error || 'Woodra could not complete your request.');
    }
    edgeResponseCache.set(key, payload);
    return payload;
  })();

  if (!signal) {
    edgeInFlightRequests.set(key, reqPromise);
    reqPromise.finally(() => {
      edgeInFlightRequests.delete(key);
    });
  }

  return reqPromise;
}

function searchInstantCatalogAndColors(query: string) {
  const tokens = normalizeQueryKey(query)
    .split(' ')
    .filter((t) => t.length >= 2);
  if (tokens.length === 0) {
    return { products: [] as Product[], swatches: [] as ColorSwatch[] };
  }

  const scoredProducts = PRODUCTS.map((product) => {
    const haystack =
      `${product.name} ${product.category} ${product.material} ${product.shortDesc} ${product.highlightTag}`.toLowerCase();
    let score = 0;
    for (const token of tokens) {
      if (product.name.toLowerCase().includes(token)) score += 3;
      else if (haystack.includes(token)) score += 1;
    }
    return { product, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.product.popularityRank - b.product.popularityRank)
    .slice(0, 4)
    .map((entry) => entry.product);

  const colorCandidates = [
    ...WOOD_FINISHES.map((w) => ({ name: w.name, hex: w.hex, text: `${w.name} ${w.woodOrigin} wood polish`.toLowerCase() })),
    ...UPHOLSTERY_OPTIONS.map((u) => ({ name: u.name, hex: u.hex, text: `${u.name} ${u.fabricType} fabric cushion`.toLowerCase() })),
  ];

  const matchedSwatches = colorCandidates
    .filter((c) => tokens.some((t) => c.text.includes(t)))
    .slice(0, 4)
    .map(({ name, hex }) => ({ name, hex }));

  return { products: scoredProducts, swatches: matchedSwatches };
}

export function WoodraBot({
  open,
  onOpenChange,
  onAddToCart,
  onCustomizeWithColors,
  onViewProductInCatalog,
}: WoodraBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [pendingImage, setPendingImage] = useState<{
    dataUrl: string;
    base64: string;
    mimeType: string;
    name: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const textInputRef = useRef<HTMLTextAreaElement | null>(null);

  const debouncedInstantText = useDebouncedValue(inputText, 220);
  const debouncedEdgePrefetchText = useDebouncedValue(inputText, 450);

  const instantMatches = useMemo(() => {
    if (!open || pendingImage || debouncedInstantText.trim().length < 2) {
      return { products: [] as Product[], swatches: [] as ColorSwatch[] };
    }
    return searchInstantCatalogAndColors(debouncedInstantText);
  }, [open, pendingImage, debouncedInstantText]);

  // Background debounced prefetch against the edge-cached GET endpoint for standalone queries
  useEffect(() => {
    const q = debouncedEdgePrefetchText.trim();
    if (!open || pendingImage || messages.length > 0 || q.length < 8) return;
    if (edgeResponseCache.has(normalizeQueryKey(q))) return;

    const controller = new AbortController();
    fetchEdgeCachedWoodraQuery(q, controller.signal).catch(() => {
      // Ignore background prefetch errors; explicit send surfaces actionable error messages
    });
    return () => controller.abort();
  }, [open, pendingImage, messages.length, debouncedEdgePrefetchText]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => {
        scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [open, messages, isLoading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);
    try {
      const prepared = await prepareUploadImage(file);
      setPendingImage({ ...prepared, name: file.name });
      textInputRef.current?.focus();
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : 'Unable to attach this room photo.');
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    void handleFileSelected(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFileSelected(file);
    }
  };

  const sendMessage = async (overrideText?: string) => {
    const trimmed = (overrideText ?? inputText).trim();
    const attached = pendingImage;

    if ((!trimmed && !attached) || isLoading) return;

    const userDisplayText =
      trimmed || 'Which furniture type, Woodra item name, and color combination suit this room?';

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: userDisplayText,
      imageDataUrl: attached?.dataUrl,
    };

    const historyForApi = messages
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInputText('');
    setPendingImage(null);
    setUploadError(null);

    const isEdgeCacheEligible = !attached && historyForApi.length === 0 && Boolean(trimmed);
    const cachedHit = isEdgeCacheEligible
      ? edgeResponseCache.get(normalizeQueryKey(userDisplayText))
      : undefined;

    if (cachedHit) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'model',
          text: cachedHit.reply,
          roomAssessment: cachedHit.roomAssessment,
          colorCombinations: cachedHit.colorCombinations,
          suggestedProducts: cachedHit.suggestedProducts,
          followUpPrompts: cachedHit.followUpPrompts,
        },
      ]);
      return;
    }

    setIsLoading(true);

    try {
      let payload: WoodraApiResponse;
      if (isEdgeCacheEligible) {
        payload = await fetchEdgeCachedWoodraQuery(userDisplayText);
      } else {
        const res = await fetch('/api/woodra-bot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: userDisplayText,
            imageBase64: attached?.base64,
            imageMimeType: attached?.mimeType,
            history: historyForApi,
          }),
        });

        const rawJson = (await res.json()) as WoodraApiResponse & { error?: string };
        if (!res.ok) {
          throw new Error(rawJson.error || 'Woodra could not complete your request.');
        }
        payload = rawJson;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: payload.reply,
        roomAssessment: payload.roomAssessment,
        colorCombinations: payload.colorCombinations,
        suggestedProducts: payload.suggestedProducts,
        followUpPrompts: payload.followUpPrompts,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      const errText =
        err instanceof Error ? err.message : 'Unable to connect to Woodra right now.';
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: errText,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage();
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const handleApplyComboToStudio = (
    combo: ColorCombinationSuggestion,
    suggestedProducts?: SuggestedProductItem[],
  ) => {
    const firstCustomizable = suggestedProducts
      ?.map((s) => PRODUCTS.find((p) => p.id === s.productId))
      .find((p): p is Product => Boolean(p && p.isCustomizable));

    const fallbackCustomizable =
      PRODUCTS.find((p) => p.id === 'vaigai-sofa') ?? PRODUCTS[0];

    onCustomizeWithColors(
      firstCustomizable ?? fallbackCustomizable,
      combo.woodFinishId || undefined,
      combo.upholsteryId || undefined,
    );
  };

  return (
    <>
      {/* Floating Woodra Circle Logo Launcher */}
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open Woodra room and color furniture advisor"
          title="Woodra"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-14 w-14 rounded-full bg-[#F7F7F0] hover:scale-105 border-2 border-[#3B6E6C] shadow-xl flex items-center justify-center p-1.5 overflow-hidden transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85042]"
        >
          {!logoError ? (
            <img
              src={WOODRA_BOT_LOGO}
              alt="Woodra Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-full w-full rounded-full object-contain"
            />
          ) : (
            <Sparkles className="w-6 h-6 text-[#B85042]" />
          )}
        </button>
      )}

      {/* Woodra Slide-Over Panel */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#262422]/40 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) onOpenChange(false);
          }}
        >
          <aside
            role="dialog"
            aria-label="Woodra Room and Color Furniture Advisor"
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className="relative w-full sm:w-[460px] md:w-[500px] h-full bg-[#F7F7F0] border-l border-[#D5D7BE] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#262422] text-[#F7F7F0] border-b border-[#D5D7BE]/20 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-11 w-11 rounded-xl bg-[#F7F7F0] p-1 flex items-center justify-center shrink-0 overflow-hidden">
                  {!logoError ? (
                    <img
                      src={WOODRA_BOT_LOGO}
                      alt="Woodra Furniture Bot Logo"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoError(true)}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Sparkles className="w-5 h-5 text-[#B85042]" />
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif text-lg font-bold tracking-wide text-[#F7F7F0] leading-tight">
                    Woodra
                  </h2>
                  <p className="text-xs text-[#E7E8D1]/80 truncate">
                    Room &amp; Color Furniture Advisor
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      setPendingImage(null);
                      setUploadError(null);
                    }}
                    aria-label="Start new conversation"
                    title="New chat"
                    className="h-9 px-2.5 rounded-lg bg-[#F7F7F0]/10 hover:bg-[#F7F7F0]/20 text-xs font-medium text-[#F7F7F0] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close Woodra assistant"
                  className="h-9 w-9 rounded-lg bg-[#F7F7F0]/10 hover:bg-[#B85042] text-[#F7F7F0] flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Drag & Drop Room Image Overlay */}
            {isDragging && (
              <div className="absolute inset-0 z-20 bg-[#3B6E6C]/90 text-[#F7F7F0] flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                <ImagePlus className="w-12 h-12 mb-3" />
                <p className="font-serif text-xl font-bold">Drop Your Room Photo Here</p>
                <p className="text-sm text-[#E7E8D1] mt-1">
                  Woodra will match the best furniture types, names, and colors.
                </p>
              </div>
            )}

            {/* Chat Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-5 bg-[#E7E8D1]/45">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-4 sm:p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-xl bg-[#ECECD8] border border-[#D5D7BE] p-1 flex items-center justify-center shrink-0">
                        <img
                          src={WOODRA_BOT_LOGO}
                          alt="Woodra"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-serif text-base font-bold text-[#262422]">
                          Vanakkam! I&apos;m Woodra.
                        </p>
                        <p className="text-xs sm:text-sm text-[#262422]/75 leading-relaxed mt-1">
                          Ask me for the best furniture color combinations, or upload a photo of your room and I&apos;ll suggest suitable furniture types and exact Woodra pieces.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Camera className="w-4 h-4 shrink-0" />
                      <span>Upload Room Photo for Recommendations</span>
                    </button>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#262422]/65 mb-2 px-1">
                      Popular color &amp; styling questions
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          className="text-left px-3.5 py-2.5 rounded-xl bg-[#F7F7F0] hover:bg-[#ECECD8] border border-[#D5D7BE] text-xs sm:text-sm text-[#262422] flex items-center justify-between gap-2 transition-colors"
                        >
                          <span>{prompt}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#B85042] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#3B6E6C] text-[#F7F7F0] px-4 py-3 space-y-2 shadow-sm">
                        {msg.imageDataUrl && (
                          <img
                            src={msg.imageDataUrl}
                            alt="Uploaded room"
                            className="w-full max-h-48 object-cover rounded-xl border border-[#F7F7F0]/20"
                          />
                        )}
                        <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
                      </div>
                    ) : (
                      <div className="w-full space-y-3">
                        <div
                          className={`rounded-2xl rounded-tl-sm border p-4 space-y-3 ${
                            msg.isError
                              ? 'bg-[#B85042]/10 border-[#B85042]/40 text-[#262422]'
                              : 'bg-[#F7F7F0] border-[#D5D7BE] text-[#262422]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={WOODRA_BOT_LOGO}
                              alt="Woodra"
                              referrerPolicy="no-referrer"
                              className="h-5 w-5 rounded object-contain shrink-0"
                            />
                            <span className="text-xs font-bold text-[#262422]">Woodra</span>
                          </div>

                          {msg.roomAssessment && (
                            <div className="rounded-xl bg-[#E7E8D1]/70 border border-[#D5D7BE] px-3 py-2 text-xs text-[#262422]/85">
                              <span className="font-semibold text-[#3B6E6C]">Room Read: </span>
                              {msg.roomAssessment}
                            </div>
                          )}

                          <p className="text-xs sm:text-sm leading-relaxed text-[#262422]/90">
                            {msg.text}
                          </p>

                          {/* Color Combinations */}
                          {msg.colorCombinations && msg.colorCombinations.length > 0 && (
                            <div className="pt-2 border-t border-[#D5D7BE] space-y-2.5">
                              <p className="text-xs font-semibold text-[#262422] flex items-center gap-1.5">
                                <Palette className="w-3.5 h-3.5 text-[#B85042]" />
                                <span>Best Color Combinations</span>
                              </p>
                              <div className="space-y-2">
                                {msg.colorCombinations.map((combo, idx) => (
                                  <div
                                    key={`${combo.title}-${idx}`}
                                    className="rounded-xl bg-[#E7E8D1]/45 border border-[#D5D7BE] p-3 space-y-2"
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <p className="text-xs font-bold text-[#262422]">
                                        {combo.title}
                                      </p>
                                      {(combo.woodFinishId || combo.upholsteryId) && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handleApplyComboToStudio(combo, msg.suggestedProducts)
                                          }
                                          className="text-[11px] font-semibold text-[#B85042] hover:underline whitespace-nowrap shrink-0"
                                        >
                                          Try in Studio
                                        </button>
                                      )}
                                    </div>
                                    {combo.wallOrAccentHint && (
                                      <p className="text-[11px] text-[#262422]/75">
                                        {combo.wallOrAccentHint}
                                      </p>
                                    )}
                                    <div className="flex flex-wrap gap-2">
                                      {combo.swatches.map((swatch, sIdx) => (
                                        <div
                                          key={`${swatch.name}-${sIdx}`}
                                          className="inline-flex items-center gap-1.5 text-[11px] text-[#262422]/85"
                                        >
                                          <span
                                            className="h-4 w-4 rounded-full border border-[#262422]/20 shrink-0"
                                            style={{ backgroundColor: swatch.hex }}
                                          />
                                          <span>{swatch.name}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Suggested Catalog Furniture Cards */}
                          {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                            <div className="pt-2 border-t border-[#D5D7BE] space-y-2.5">
                              <p className="text-xs font-semibold text-[#262422]">
                                Suggested Woodra Furniture
                              </p>
                              <div className="space-y-2.5">
                                {msg.suggestedProducts.map((item) => {
                                  const product = PRODUCTS.find((p) => p.id === item.productId);
                                  if (!product) return null;
                                  const isAdded = recentlyAddedId === product.id;

                                  return (
                                    <div
                                      key={product.id}
                                      className="rounded-xl bg-[#FFFFFF] border border-[#D5D7BE] p-2.5 flex gap-3 items-start"
                                    >
                                      <button
                                        type="button"
                                        onClick={() => onViewProductInCatalog(product)}
                                        className="w-20 h-16 rounded-lg overflow-hidden bg-[#ECECD8] shrink-0"
                                      >
                                        <FurnitureVisual
                                          imageUrl={product.imageUrl}
                                          illustration={product.illustration}
                                          alt={product.name}
                                          className="w-full h-full"
                                          imageClassName="w-full h-full object-cover"
                                        />
                                      </button>

                                      <div className="min-w-0 flex-1 space-y-1">
                                        <button
                                          type="button"
                                          onClick={() => onViewProductInCatalog(product)}
                                          className="text-left font-serif text-xs sm:text-sm font-bold text-[#262422] hover:text-[#B85042] leading-snug block"
                                        >
                                          {product.name}
                                        </button>
                                        <p className="text-[11px] text-[#262422]/65">
                                          {product.category} · {product.material} ·{' '}
                                          <span className="font-semibold text-[#262422] tabular-nums">
                                            {formatINR(product.price)}
                                          </span>
                                        </p>
                                        <p className="text-[11px] text-[#262422]/80 leading-snug">
                                          {item.reason}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-2 pt-1">
                                          <button
                                            type="button"
                                            onClick={() => handleQuickAdd(product)}
                                            className={`h-7 px-2.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                                              isAdded
                                                ? 'bg-[#B85042] text-[#F7F7F0]'
                                                : 'bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0]'
                                            }`}
                                          >
                                            {isAdded ? (
                                              <>
                                                <Check className="w-3 h-3" />
                                                <span>Added</span>
                                              </>
                                            ) : (
                                              <>
                                                <ShoppingBag className="w-3 h-3" />
                                                <span>Add to Cart</span>
                                              </>
                                            )}
                                          </button>

                                          {product.isCustomizable && (
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const topCombo = msg.colorCombinations?.[0];
                                                onCustomizeWithColors(
                                                  product,
                                                  topCombo?.woodFinishId || undefined,
                                                  topCombo?.upholsteryId || undefined,
                                                );
                                              }}
                                              className="h-7 px-2.5 rounded-lg border border-[#B85042] text-[#B85042] hover:bg-[#B85042] hover:text-[#F7F7F0] text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
                                            >
                                              <Palette className="w-3 h-3" />
                                              <span>Customize</span>
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Follow-up Prompts */}
                        {msg.followUpPrompts && msg.followUpPrompts.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {msg.followUpPrompts.map((followUp) => (
                              <button
                                key={followUp}
                                type="button"
                                disabled={isLoading}
                                onClick={() => void sendMessage(followUp)}
                                className="px-3 py-1.5 rounded-full bg-[#F7F7F0] hover:bg-[#ECECD8] border border-[#D5D7BE] text-[11px] font-medium text-[#262422] transition-colors disabled:opacity-50"
                              >
                                {followUp}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}

              {isLoading && (
                <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl rounded-tl-sm p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={WOODRA_BOT_LOGO}
                      alt="Woodra"
                      referrerPolicy="no-referrer"
                      className="h-5 w-5 rounded object-contain"
                    />
                    <span className="text-xs font-semibold text-[#262422]">
                      Woodra is matching colors and pieces...
                    </span>
                  </div>
                  <div className="h-3 rounded bg-[#E7E8D1] skeleton-shimmer w-5/6" />
                  <div className="h-3 rounded bg-[#E7E8D1] skeleton-shimmer w-2/3" />
                </div>
              )}

              <div ref={scrollAnchorRef} />
            </div>

            {/* Composer Footer */}
            <form
              onSubmit={handleSubmit}
              className="p-3.5 sm:p-4 bg-[#F7F7F0] border-t border-[#D5D7BE] space-y-2.5 shrink-0"
            >
              {uploadError && (
                <p className="text-xs text-[#B85042] font-medium px-1">{uploadError}</p>
              )}

              {(instantMatches.products.length > 0 || instantMatches.swatches.length > 0) && (
                <div className="rounded-xl bg-[#ECECD8]/85 border border-[#D5D7BE] p-2.5 space-y-2">
                  {instantMatches.swatches.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold text-[#3B6E6C]">
                        Matching Finishes:
                      </span>
                      {instantMatches.swatches.map((s) => (
                        <span
                          key={s.name}
                          className="inline-flex items-center gap-1 text-[11px] text-[#262422]"
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-[#262422]/20"
                            style={{ backgroundColor: s.hex }}
                          />
                          <span>{s.name}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {instantMatches.products.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto pb-0.5">
                      {instantMatches.products.map((prod) => (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => onViewProductInCatalog(prod)}
                          className="flex items-center gap-2 p-1.5 pr-2.5 rounded-lg bg-[#FFFFFF] hover:border-[#3B6E6C] border border-[#D5D7BE] shrink-0 text-left transition-colors"
                        >
                          <div className="h-9 w-11 rounded overflow-hidden bg-[#ECECD8] shrink-0">
                            <FurnitureVisual
                              imageUrl={prod.imageUrl}
                              illustration={prod.illustration}
                              alt={prod.name}
                              className="h-full w-full"
                              imageClassName="h-full w-full object-cover"
                            />
                          </div>
                          <div className="max-w-[140px]">
                            <p className="text-[11px] font-semibold text-[#262422] truncate">
                              {prod.name}
                            </p>
                            <p className="text-[10px] text-[#3B6E6C] font-bold tabular-nums">
                              {formatINR(prod.price)}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {pendingImage && (
                <div className="flex items-center justify-between gap-2 bg-[#ECECD8] border border-[#D5D7BE] rounded-xl p-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={pendingImage.dataUrl}
                      alt="Selected room preview"
                      className="h-11 w-14 rounded-lg object-cover border border-[#D5D7BE] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#262422] truncate">
                        Room Photo Attached
                      </p>
                      <p className="text-[11px] text-[#262422]/65 truncate">
                        {pendingImage.name}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingImage(null)}
                    aria-label="Remove attached room image"
                    className="h-7 w-7 rounded-lg hover:bg-[#D5D7BE]/60 text-[#262422]/70 flex items-center justify-center shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileInputChange}
                className="hidden"
                aria-label="Upload room photo"
              />

              <div className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload a room photo"
                  aria-label="Upload a room photo"
                  className="h-11 w-11 rounded-xl bg-[#ECECD8] hover:bg-[#D5D7BE] border border-[#D5D7BE] text-[#3B6E6C] flex items-center justify-center shrink-0 transition-colors"
                >
                  <ImagePlus className="w-5 h-5" />
                </button>

                <textarea
                  ref={textInputRef}
                  rows={1}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder={
                    pendingImage
                      ? 'Ask what furniture & colors suit this room...'
                      : 'Ask for color combos or upload a room photo...'
                  }
                  className="flex-1 min-h-[44px] max-h-28 py-2.5 px-3.5 rounded-xl bg-[#FFFFFF] border border-[#D5D7BE] text-sm text-[#262422] placeholder:text-[#262422]/45 resize-none focus:outline-none focus:border-[#3B6E6C]"
                />

                <button
                  type="submit"
                  disabled={isLoading || (!inputText.trim() && !pendingImage)}
                  aria-label="Send message to Woodra"
                  className="h-11 px-4 rounded-xl bg-[#B85042] hover:bg-[#9C3F32] disabled:opacity-45 text-[#F7F7F0] font-semibold inline-flex items-center justify-center shrink-0 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}
