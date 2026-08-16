import "server-only";
import type { ContentType, Settings } from "@/types/blogGen";

const LENGTH_GUIDE: Record<ContentType, Record<Settings["length"], string>> = {
  title: {
    짧게: "12자 내외의 짧고 강렬한 제목",
    보통: "20~30자 내외의 균형 잡힌 제목",
    길게: "30자 이상의 구체적이고 설명적인 제목",
  },
  intro: {
    짧게: "2~3문장으로 구성된 짧은 도입부",
    보통: "3~4문장으로 구성된 도입부",
    길게: "5~6문장으로 구성된 상세한 도입부",
  },
  outline: {
    짧게: "3~4개 항목으로 구성된 간단한 개요",
    보통: "4~6개 항목으로 구성된 개요",
    길게: "6~8개 항목(하위 항목 포함 가능)으로 구성된 상세한 개요",
  },
  draft: {
    짧게: "1~2개 문단으로 구성된 짧은 초안",
    보통: "2~3개 문단으로 구성된 초안",
    길게: "3~5개 문단으로 구성된 상세한 초안",
  },
};

const TYPE_INSTRUCTION: Record<ContentType, string> = {
  title: "블로그 글의 제목 후보. 클릭을 부르되 과장되거나 낚시성이 아닐 것. 한 줄로 작성.",
  intro: "블로그 글을 여는 도입부(첫 문단). 독자의 흥미를 끌고 자연스럽게 본문으로 이어질 것.",
  outline:
    "블로그 글의 본문 개요. 번호 또는 기호를 붙인 목차 형태로, 항목 사이는 줄바꿈으로 구분할 것.",
  draft:
    "블로그 글의 본문 초안. 실제로 발행해도 될 수준의 완성된 문장으로, 문단 사이는 빈 줄로 구분할 것.",
};

export function buildPrompt(
  type: ContentType,
  settings: Settings,
  count: number,
  avoid: string[]
): string {
  const lines: string[] = [];

  lines.push(`당신은 한국어 블로그 콘텐츠 작가입니다. 아래 조건에 맞는 ${TYPE_INSTRUCTION[type]}`);
  lines.push("");
  lines.push("[조건]");
  lines.push(`- 주제: ${settings.topic.trim()}`);
  if (settings.keywords.trim()) lines.push(`- 키워드: ${settings.keywords.trim()}`);
  lines.push(`- 톤앤매너: ${settings.tone}`);
  if (settings.targetReader.trim()) lines.push(`- 타겟 독자: ${settings.targetReader.trim()}`);
  lines.push(`- 분량: ${LENGTH_GUIDE[type][settings.length]}`);
  if (settings.extraInstructions.trim()) lines.push(`- 추가 지침: ${settings.extraInstructions.trim()}`);
  lines.push("");
  lines.push(`서로 뚜렷하게 다른 표현과 접근으로 ${count}개의 변형을 만들어 주세요.`);

  if (avoid.length > 0) {
    lines.push("");
    lines.push("다음 기존 결과들과는 겹치지 않는 새로운 표현으로 작성해 주세요:");
    avoid.forEach((text) => lines.push(`- ${text}`));
  }

  lines.push("");
  lines.push(
    `반드시 ${count}개의 문자열을 담은 JSON 배열만 출력하세요. 설명, 마크다운 코드블록, 다른 텍스트 없이 순수 JSON 배열만 응답해야 합니다.`
  );
  lines.push(`예: ["변형 1 내용", "변형 2 내용"]`);

  return lines.join("\n");
}

export const MAX_TOKENS: Record<ContentType, number> = {
  title: 1024,
  intro: 3072,
  outline: 3072,
  draft: 8192,
};
