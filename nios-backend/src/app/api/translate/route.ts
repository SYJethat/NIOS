import { NextRequest } from "next/server";
import { jsonError, jsonOk } from "@/lib/api-utils";

const BHASHINI_INFERENCE_URL =
  "https://dhruva-api.bhashini.gov.in/services/inference/pipeline";
const BHASHINI_SERVICE_ID = "ai4bharat/indictrans-v2-all-gpu--t4";
const MAX_CACHE_ENTRIES = 15000;
const BATCH_SIZE = 25;

const SUPPORTED_LANGUAGES = new Set([
  "en",
  "as",
  "bn",
  "brx",
  "doi",
  "gu",
  "hi",
  "kn",
  "ks",
  "kok",
  "mai",
  "ml",
  "mni",
  "mr",
  "ne",
  "or",
  "pa",
  "sa",
  "sat",
  "sd",
  "ta",
  "te",
  "ur",
]);

const translationCache = new Map<string, string>();

function setCachedTranslation(key: string, value: string) {
  if (translationCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = translationCache.keys().next().value;
    if (firstKey !== undefined) {
      translationCache.delete(firstKey);
    }
  }
  translationCache.set(key, value);
}

interface BhashiniOutputItem {
  source?: string;
  target?: string;
}

interface BhashiniResponse {
  pipelineResponse?: Array<{
    taskType?: string;
    output?: BhashiniOutputItem[];
  }>;
}

async function translateBatch(
  texts: string[],
  sourceLanguage: string,
  targetLanguage: string,
  inferenceKey: string,
  udyatKey?: string
): Promise<string[]> {
  if (texts.length === 0) return [];

  const headers: Record<string, string> = {
    Accept: "*/*",
    "Content-Type": "application/json",
    Authorization: inferenceKey,
  };

  if (udyatKey) {
    headers["ulcaApiKey"] = udyatKey;
  }

  const res = await fetch(BHASHINI_INFERENCE_URL, {
    method: "POST",
    headers,
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      pipelineTasks: [
        {
          taskType: "translation",
          config: {
            language: {
              sourceLanguage,
              targetLanguage,
            },
            serviceId: BHASHINI_SERVICE_ID,
          },
        },
      ],
      inputData: {
        input: texts.map((source) => ({ source })),
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Bhashini API returned HTTP ${res.status}`);
  }

  const data = (await res.json()) as BhashiniResponse;
  const outputs = data?.pipelineResponse?.[0]?.output ?? [];

  return texts.map((original, index) => {
    const translated = outputs[index]?.target;
    return typeof translated === "string" && translated.trim().length > 0
      ? translated
      : original;
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      texts?: unknown;
      targetLanguage?: unknown;
      sourceLanguage?: unknown;
    };

    const targetLanguage =
      typeof body.targetLanguage === "string"
        ? body.targetLanguage.trim()
        : "";
    const sourceLanguage =
      typeof body.sourceLanguage === "string" && body.sourceLanguage.trim()
        ? body.sourceLanguage.trim()
        : "en";

    if (!SUPPORTED_LANGUAGES.has(targetLanguage)) {
      return jsonError(`Unsupported target language: ${targetLanguage}`, 400);
    }

    if (!SUPPORTED_LANGUAGES.has(sourceLanguage)) {
      return jsonError(`Unsupported source language: ${sourceLanguage}`, 400);
    }

    if (!Array.isArray(body.texts)) {
      return jsonError("texts must be an array of strings", 400);
    }

    const inputTexts = body.texts
      .slice(0, 200)
      .map((item) => (typeof item === "string" ? item : ""));

    if (targetLanguage === sourceLanguage || inputTexts.length === 0) {
      return jsonOk({
        translations: inputTexts,
        targetLanguage,
        cachedCount: inputTexts.length,
        translatedCount: 0,
      });
    }

    const inferenceKey = process.env.BHASHINI_INFERENCE_KEY;
    const udyatKey = process.env.BHASHINI_UDYAT_KEY;

    if (!inferenceKey) {
      return jsonError("BHASHINI_INFERENCE_KEY is not configured", 500);
    }

    const uniqueUncached: string[] = [];
    const seenUncached = new Set<string>();
    let cachedCount = 0;

    for (const text of inputTexts) {
      const trimmed = text.trim();
      if (!trimmed) continue;

      const cacheKey = `${sourceLanguage}:${targetLanguage}:${trimmed}`;
      if (translationCache.has(cacheKey)) {
        cachedCount++;
      } else if (!seenUncached.has(trimmed)) {
        seenUncached.add(trimmed);
        uniqueUncached.push(trimmed);
      }
    }

    let translatedCount = 0;
    for (let i = 0; i < uniqueUncached.length; i += BATCH_SIZE) {
      const chunk = uniqueUncached.slice(i, i + BATCH_SIZE);
      try {
        const results = await translateBatch(
          chunk,
          sourceLanguage,
          targetLanguage,
          inferenceKey,
          udyatKey
        );
        chunk.forEach((source, idx) => {
          const translated = results[idx] ?? source;
          setCachedTranslation(
            `${sourceLanguage}:${targetLanguage}:${source}`,
            translated
          );
          if (translated !== source) {
            translatedCount++;
          }
        });
      } catch (err) {
        console.error("[Bhashini] Batch translation failed:", err);
      }
    }

    const translations = inputTexts.map((text) => {
      const trimmed = text.trim();
      if (!trimmed) return text;
      const cached = translationCache.get(
        `${sourceLanguage}:${targetLanguage}:${trimmed}`
      );
      if (!cached) return text;
      // Preserve leading/trailing whitespace from original node
      const leading = text.match(/^\s*/)?.[0] ?? "";
      const trailing = text.match(/\s*$/)?.[0] ?? "";
      return `${leading}${cached}${trailing}`;
    });

    return jsonOk({
      translations,
      targetLanguage,
      cachedCount,
      translatedCount,
    });
  } catch (err) {
    console.error("[/api/translate] Error:", err);
    return jsonError("Failed to process translation request", 500);
  }
}
