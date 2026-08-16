export type ContentType = "title" | "intro" | "outline" | "draft";

export type Tone = "전문적" | "친근한" | "설득적" | "정보 전달" | "유머러스";

export type Length = "짧게" | "보통" | "길게";

export type VariantCount = 3 | 5;

export type ModelName = "Claude Opus 4.5" | "Claude Sonnet 5" | "Claude Haiku 4.5";

export type ModelSelection = Record<ContentType, ModelName>;

export type View = "generator" | "favorites" | "history";

export type Settings = {
  topic: string;
  keywords: string;
  tone: Tone;
  targetReader: string;
  length: Length;
  variantCount: VariantCount;
  extraInstructions: string;
};

export type GenerationResults = {
  title: string[];
  intro: string[];
  outline: string[];
  draft: string[];
};

export type GenerationStatus = "empty" | "loading" | "results";

// key: "blog-gen-history"
export type HistoryEntry = {
  id: string;
  createdAt: string; // ISO
  settings: Settings;
  results: GenerationResults;
};

// key: "blog-gen-favorites"
export type FavoriteEntry = {
  id: string;
  type: ContentType;
  text: string;
  createdAt: string;
  sourceHistoryId?: string;
};
