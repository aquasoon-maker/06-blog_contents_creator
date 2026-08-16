import type { ContentType, ModelName, Settings } from "@/types/blogGen";

type GenerateResponse = { variants: string[] } | { error: string; message: string };

export async function fetchVariants(
  type: ContentType,
  settings: Settings,
  count: number,
  model: ModelName,
  avoid: string[] = []
): Promise<string[]> {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, count, model, settings, avoid }),
  });
  const data = (await res.json()) as GenerateResponse;
  if (!res.ok || "error" in data) {
    throw new Error("message" in data ? data.message : "콘텐츠 생성에 실패했어요");
  }
  return data.variants;
}

export async function fetchApiStatus(): Promise<boolean> {
  try {
    const res = await fetch("/api/status");
    const data = (await res.json()) as { hasApiKey: boolean };
    return data.hasApiKey;
  } catch {
    return false;
  }
}
