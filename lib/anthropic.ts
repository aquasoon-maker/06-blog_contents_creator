import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { MAX_TOKENS, buildPrompt } from "@/lib/prompts";
import type { ContentType, Settings } from "@/types/blogGen";

export function hasApiKey(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

function extractJsonArray(text: string): unknown {
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  if (start === -1 || end === -1 || end < start) {
    throw new Error("응답에서 JSON 배열을 찾지 못했어요");
  }
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    throw new Error("응답을 JSON으로 해석하지 못했어요");
  }
}

const variantsSchema = z.array(z.string().min(1));

export async function generateVariants(
  type: ContentType,
  settings: Settings,
  modelId: string,
  count: number,
  avoid: string[]
): Promise<string[]> {
  if (!hasApiKey()) {
    throw new Error("ANTHROPIC_API_KEY가 설정되지 않았어요");
  }

  const client = new Anthropic();
  const prompt = buildPrompt(type, settings, count, avoid);

  const response = await client.messages.create({
    model: modelId,
    max_tokens: MAX_TOKENS[type],
    messages: [{ role: "user", content: prompt }],
  });

  if (response.stop_reason === "refusal") {
    throw new Error("Claude가 이 요청에 대한 생성을 거부했어요");
  }
  if (response.stop_reason === "max_tokens") {
    throw new Error("응답이 너무 길어서 잘렸어요. 다시 시도해 주세요");
  }

  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Claude 응답에서 텍스트를 찾지 못했어요");
  }

  const parsed = variantsSchema.safeParse(extractJsonArray(textBlock.text));
  if (!parsed.success) {
    throw new Error("응답 형식이 올바르지 않아요");
  }

  const variants = parsed.data.map((v) => v.trim()).filter(Boolean);
  if (variants.length < count) {
    throw new Error(`요청한 ${count}개보다 적은 변형을 받았어요`);
  }

  return variants.slice(0, count);
}
