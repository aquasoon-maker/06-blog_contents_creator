import { NextResponse } from "next/server";
import { z } from "zod";
import { generateVariants, hasApiKey } from "@/lib/anthropic";
import { MODEL_IDS } from "@/lib/constants";
import type { ModelName } from "@/types/blogGen";

const settingsSchema = z.object({
  topic: z.string().min(1),
  keywords: z.string(),
  tone: z.enum(["전문적", "친근한", "설득적", "정보 전달", "유머러스"]),
  targetReader: z.string(),
  length: z.enum(["짧게", "보통", "길게"]),
  variantCount: z.union([z.literal(3), z.literal(5)]),
  extraInstructions: z.string(),
});

const modelNames = Object.keys(MODEL_IDS) as [ModelName, ...ModelName[]];

const requestSchema = z.object({
  type: z.enum(["title", "intro", "outline", "draft"]),
  count: z.number().int().min(1).max(5),
  model: z.enum(modelNames),
  settings: settingsSchema,
  avoid: z.array(z.string()).default([]),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request", message: "요청 형식이 올바르지 않아요" }, { status: 400 });
  }

  if (!hasApiKey()) {
    return NextResponse.json(
      { error: "no_api_key", message: "ANTHROPIC_API_KEY가 설정되지 않았어요. .env.local을 확인해 주세요." },
      { status: 503 }
    );
  }

  const { type, count, model, settings, avoid } = parsed.data;

  try {
    const variants = await generateVariants(type, settings, MODEL_IDS[model], count, avoid);
    return NextResponse.json({ variants });
  } catch (error) {
    const message = error instanceof Error ? error.message : "콘텐츠 생성에 실패했어요";
    return NextResponse.json({ error: "generation_failed", message }, { status: 502 });
  }
}
