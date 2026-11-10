export interface AttributionData {
  text: string;
  url?: string;
  isAi: boolean;
}

export type AttributionInput =
  | string
  | {
      text?: string;
      author?: string;
      source?: string;
      url?: string;
      isAi?: boolean;
    };

const AI_KEYWORD_REGEX =
  /\b(ai|artificial intelligence|midjourney|dall-?e|stable diffusion|flux|chatgpt|copilot|gemini)\b/i;

export function parseAttribution(
  attr?: AttributionInput | null,
  credit?: AttributionInput | null
): AttributionData | null {
  const target = attr ?? credit;
  if (!target) return null;

  if (typeof target === "string") {
    const trimmed = target.trim();
    if (!trimmed) return null;
    const isAi = AI_KEYWORD_REGEX.test(trimmed);
    return {
      text: trimmed,
      isAi,
    };
  }

  const rawText = target.text || target.author || target.source || "";
  const isAi = target.isAi ?? (rawText ? AI_KEYWORD_REGEX.test(rawText) : false);

  if (!rawText && !target.isAi) return null;

  return {
    text: rawText || (isAi ? "AI generated image" : "Image source"),
    url: target.url,
    isAi: Boolean(isAi),
  };
}

