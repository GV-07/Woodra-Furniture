import {
  type GenerateContentResponse,
  GoogleGenAI,
  type Part,
  ThinkingLevel,
  Type,
} from '@google/genai';
import {
  CATALOG_PRODUCTS_SUMMARY,
  UPHOLSTERY_SUMMARY,
  WOOD_FINISHES_SUMMARY,
} from './catalogData.ts';

export interface WoodraHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface WoodraAdvisorRequest {
  message: string;
  imageBase64?: string;
  imageMimeType?: string;
  history?: WoodraHistoryTurn[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ColorCombinationSuggestion {
  title: string;
  woodFinishId: string;
  upholsteryId: string;
  wallOrAccentHint: string;
  swatches: ColorSwatch[];
}

export interface SuggestedProductItem {
  productId: string;
  productName: string;
  reason: string;
}

export interface WoodraAdvisorResponse {
  reply: string;
  roomAssessment?: string;
  colorCombinations: ColorCombinationSuggestion[];
  suggestedProducts: SuggestedProductItem[];
  followUpPrompts: string[];
}

const ALLOWED_IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error(
      'Woodra requires a configured Gemini API key. Please add GEMINI_API_KEY in the Settings > Secrets panel.',
    );
    (err as Error & { statusCode?: number }).statusCode = 503;
    throw err;
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildSystemInstruction(): string {
  const catalogLines = CATALOG_PRODUCTS_SUMMARY.map(
    (p) => `${p.id}|${p.name}|${p.category}|${p.material}|₹${p.price}`,
  ).join('\n');

  const woodLines = WOOD_FINISHES_SUMMARY.map(
    (w) => `${w.id}:${w.name}(${w.hex})`,
  ).join(', ');

  const upholsteryLines = UPHOLSTERY_SUMMARY.map(
    (u) => `${u.id}:${u.name}(${u.hex})`,
  ).join(', ');

  return `You are Woodra, the fast furniture & color advisor for Woodra Furniture (Madurai).
Specialties:
1) Recommend best furniture color combinations (walls, flooring, wood polish, fabric/steel/plastic finishes).
2) Analyze uploaded room photos and suggest suitable furniture types and exact Woodra catalog furniture names.

Rules:
- Reply crisply in 2 short sentences. Output strictly valid JSON without unescaped double quotes inside strings.
- Only suggest items from the catalog below using exact id and name (2-3 items).
- Suggest 1-2 colorCombinations using exact woodFinishId/upholsteryId when applicable (else empty string) and 2-3 swatches with hex codes.
- Include roomAssessment (1 short line) only when a room photo is attached.
- Include 2 short followUpPrompts.

Wood finishes: ${woodLines}
Upholstery: ${upholsteryLines}
Catalog (id|name|room|material|price):
${catalogLines}`;
}

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Conversational answer explaining the best color combinations and furniture recommendations.',
    },
    roomAssessment: {
      type: Type.STRING,
      description: 'Brief assessment of the uploaded room photo (walls, flooring, lighting, scale), or empty string if no photo was provided.',
    },
    colorCombinations: {
      type: Type.ARRAY,
      description: 'Up to 3 curated color combinations tailored to the customer query or room image.',
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          woodFinishId: { type: Type.STRING },
          upholsteryId: { type: Type.STRING },
          wallOrAccentHint: { type: Type.STRING },
          swatches: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                hex: { type: Type.STRING },
              },
              required: ['name', 'hex'],
            },
          },
        },
        required: ['title', 'woodFinishId', 'upholsteryId', 'wallOrAccentHint', 'swatches'],
      },
    },
    suggestedProducts: {
      type: Type.ARRAY,
      description: '1 to 4 exact furniture products from the Woodra catalog suited to the room or color question.',
      items: {
        type: Type.OBJECT,
        properties: {
          productId: { type: Type.STRING },
          productName: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['productId', 'productName', 'reason'],
      },
    },
    followUpPrompts: {
      type: Type.ARRAY,
      description: '2 to 3 short natural follow-up questions the customer might tap next.',
      items: { type: Type.STRING },
    },
  },
  required: ['reply', 'colorCombinations', 'suggestedProducts', 'followUpPrompts'],
};

function sanitizeHex(raw: string | undefined): string {
  if (!raw) return '#B58246';
  const cleaned = raw.trim();
  return /^#[0-9A-Fa-f]{6}$/.test(cleaned) ? cleaned : '#B58246';
}

function normalizeResponse(raw: Partial<WoodraAdvisorResponse>): WoodraAdvisorResponse {
  const productById = new Map(CATALOG_PRODUCTS_SUMMARY.map((p) => [p.id, p]));
  const productByName = new Map(
    CATALOG_PRODUCTS_SUMMARY.map((p) => [p.name.toLowerCase(), p]),
  );
  const validWoodIds = new Set(WOOD_FINISHES_SUMMARY.map((w) => w.id));
  const validUpholsteryIds = new Set(UPHOLSTERY_SUMMARY.map((u) => u.id));

  const seenProductIds = new Set<string>();
  const suggestedProducts: SuggestedProductItem[] = [];

  for (const item of raw.suggestedProducts ?? []) {
    const matched =
      productById.get(item.productId) ??
      productByName.get((item.productName ?? '').trim().toLowerCase());
    if (matched && !seenProductIds.has(matched.id)) {
      seenProductIds.add(matched.id);
      suggestedProducts.push({
        productId: matched.id,
        productName: matched.name,
        reason: item.reason?.trim() || `${matched.category} crafted in ${matched.material}.`,
      });
    }
  }

  const colorCombinations: ColorCombinationSuggestion[] = (raw.colorCombinations ?? [])
    .slice(0, 3)
    .map((combo) => ({
      title: combo.title?.trim() || 'Balanced Teak & Linen Pairing',
      woodFinishId: validWoodIds.has(combo.woodFinishId) ? combo.woodFinishId : '',
      upholsteryId: validUpholsteryIds.has(combo.upholsteryId) ? combo.upholsteryId : '',
      wallOrAccentHint: combo.wallOrAccentHint?.trim() || '',
      swatches: (combo.swatches ?? []).slice(0, 4).map((s) => ({
        name: s.name?.trim() || 'Accent',
        hex: sanitizeHex(s.hex),
      })),
    }));

  return {
    reply:
      raw.reply?.trim() ||
      'Here are the best Woodra color pairings and furniture pieces for your space.',
    roomAssessment: raw.roomAssessment?.trim() || undefined,
    colorCombinations,
    suggestedProducts: suggestedProducts.slice(0, 4),
    followUpPrompts: (raw.followUpPrompts ?? [])
      .map((p) => p.trim())
      .filter(Boolean)
      .slice(0, 3),
  };
}

function parseModelJson(rawText: string): Partial<WoodraAdvisorResponse> {
  let cleaned = rawText.trim();

  // Strip optional markdown code fences if emitted
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  // Extract outermost JSON object if extra prose wraps it
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  try {
    return JSON.parse(cleaned) as Partial<WoodraAdvisorResponse>;
  } catch {
    // Sanitize trailing commas and stray raw newlines/control chars inside JSON strings
    const sanitized = cleaned
      .replace(/,\s*([}\]])/g, '$1')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ');
    return JSON.parse(sanitized) as Partial<WoodraAdvisorResponse>;
  }
}

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const MAX_CACHE_ENTRIES = 200;

interface CachedEntry {
  data: WoodraAdvisorResponse;
  expiresAt: number;
}

const commonQueryCache = new Map<string, CachedEntry>();
const inFlightRequests = new Map<string, Promise<WoodraAdvisorResponse>>();

function normalizeCacheKey(rawMessage: string): string {
  return rawMessage
    .toLowerCase()
    .replace(/[^\w\s₹]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCachedResponse(key: string): WoodraAdvisorResponse | null {
  const entry = commonQueryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    commonQueryCache.delete(key);
    return null;
  }
  // Refresh LRU insertion order
  commonQueryCache.delete(key);
  commonQueryCache.set(key, entry);
  return entry.data;
}

function setCachedResponse(key: string, data: WoodraAdvisorResponse): void {
  if (!key) return;
  if (commonQueryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = commonQueryCache.keys().next().value;
    if (oldestKey) commonQueryCache.delete(oldestKey);
  }
  commonQueryCache.set(key, {
    data,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}

export async function askWoodraAdvisor(
  payload: WoodraAdvisorRequest,
): Promise<WoodraAdvisorResponse> {
  const message = (payload.message ?? '').trim();
  const hasImage = Boolean(payload.imageBase64);

  if (!message && !hasImage) {
    const err = new Error('Please type a question or upload a room image for Woodra.');
    (err as Error & { statusCode?: number }).statusCode = 400;
    throw err;
  }

  if (hasImage && (!payload.imageMimeType || !ALLOWED_IMAGE_MIMES.has(payload.imageMimeType))) {
    const err = new Error('Unsupported image format. Please upload a JPG, PNG, or WebP room photo.');
    (err as Error & { statusCode?: number }).statusCode = 400;
    throw err;
  }

  const recentHistory = (payload.history ?? [])
    .slice(-6)
    .filter((turn) => turn.text && turn.text.trim().length > 0);

  const isCacheableTextQuery = !hasImage && recentHistory.length === 0 && message.length > 0;
  const cacheKey = isCacheableTextQuery ? normalizeCacheKey(message) : '';

  if (isCacheableTextQuery && cacheKey) {
    const cached = getCachedResponse(cacheKey);
    if (cached) {
      return cached;
    }
    const existingPromise = inFlightRequests.get(cacheKey);
    if (existingPromise) {
      return existingPromise;
    }
  }

  const runQuery = async (): Promise<WoodraAdvisorResponse> => {
    const ai = getAiClient();
    const parts: Part[] = [];

    if (recentHistory.length > 0) {
      const historyTranscript = recentHistory
        .map((turn) => `${turn.role === 'user' ? 'Customer' : 'Woodra'}: ${turn.text.trim()}`)
        .join('\n');
      parts.push({ text: `Recent conversation context:\n${historyTranscript}\n` });
    }

    if (payload.imageBase64 && payload.imageMimeType) {
      const strippedBase64 = payload.imageBase64.replace(/^data:[^;]+;base64,/, '');
      parts.push({
        inlineData: {
          mimeType: payload.imageMimeType,
          data: strippedBase64,
        },
      });
    }

    const promptText =
      message ||
      'Please analyze this room photo and recommend the best furniture types, exact Woodra catalog furniture names, and ideal color combinations for this room.';

    parts.push({ text: promptText });

    const systemInstruction = buildSystemInstruction();

    let lastParseError: unknown;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const attemptParts: Part[] =
        attempt === 0
          ? parts
          : [
              ...parts,
              {
                text: 'IMPORTANT: Return only valid JSON without unescaped double quotes inside strings.',
              },
            ];

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: { parts: attemptParts },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        lastParseError = new Error('Woodra returned an empty response. Please try again.');
        continue;
      }

      try {
        const parsed = parseModelJson(rawText);
        const normalized = normalizeResponse(parsed);
        if (isCacheableTextQuery && cacheKey) {
          setCachedResponse(cacheKey, normalized);
        }
        return normalized;
      } catch (parseErr) {
        lastParseError = parseErr;
      }
    }

    console.error('[Woodra JSON Parse Error]', lastParseError);
    throw new Error('Woodra had trouble formatting that suggestion. Please try sending your question again.');
  };

  if (isCacheableTextQuery && cacheKey) {
    const promise = runQuery().finally(() => {
      inFlightRequests.delete(cacheKey);
    });
    inFlightRequests.set(cacheKey, promise);
    return promise;
  }

  return runQuery();
}
