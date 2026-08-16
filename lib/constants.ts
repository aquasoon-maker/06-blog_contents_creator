import type { ContentType, Length, ModelName, ModelSelection, Tone, VariantCount } from "@/types/blogGen";

export const TONE_OPTIONS: Tone[] = ["전문적", "친근한", "설득적", "정보 전달", "유머러스"];

export const LENGTH_OPTIONS: Length[] = ["짧게", "보통", "길게"];

export const VARIANT_COUNT_OPTIONS: VariantCount[] = [3, 5];

export const MODEL_OPTIONS: ModelName[] = ["Claude Opus 5", "Claude Sonnet 5", "Claude Haiku 4.5"];

// 화면 표시용 이름 -> 실제 Claude API 모델 ID
export const MODEL_IDS: Record<ModelName, string> = {
  "Claude Opus 5": "claude-opus-5",
  "Claude Sonnet 5": "claude-sonnet-5",
  "Claude Haiku 4.5": "claude-haiku-4-5-20251001",
};

export const TYPE_ORDER: ContentType[] = ["title", "intro", "outline", "draft"];

export const TYPE_META: Record<ContentType, { label: string; description: string; color: string }> = {
  title: { label: "제목", description: "클릭을 부르는 제목 후보", color: "var(--type-title)" },
  intro: { label: "도입부", description: "글을 여는 첫 문단", color: "var(--type-intro)" },
  outline: { label: "본문 개요", description: "글 전체의 뼈대", color: "var(--type-outline)" },
  draft: { label: "본문 초안", description: "바로 다듬어 쓰는 초안", color: "var(--type-draft)" },
};

export const DEFAULT_MODEL_SELECTION: ModelSelection = {
  title: "Claude Sonnet 5",
  intro: "Claude Sonnet 5",
  outline: "Claude Sonnet 5",
  draft: "Claude Sonnet 5",
};

export const DEFAULT_SETTINGS = {
  topic: "",
  keywords: "",
  tone: "친근한" as Tone,
  targetReader: "",
  length: "보통" as Length,
  variantCount: 3 as VariantCount,
  extraInstructions: "",
};

export const HISTORY_STORAGE_KEY = "blog-gen-history";
export const FAVORITES_STORAGE_KEY = "blog-gen-favorites";
export const THEME_STORAGE_KEY = "blog-gen-theme";

export const HISTORY_LIMIT = 50;
