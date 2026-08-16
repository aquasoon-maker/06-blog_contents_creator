import type { ContentType, Length, Settings } from "@/types/blogGen";

// 목업 생성기: 실제 Claude API 연동 전까지 입력값(주제/키워드/톤/타겟독자/길이)을
// 반영한 그럴듯한 텍스트를 로컬에서 만들어낸다. 함수 시그니처(async, type+settings+count)는
// 이후 실제 API 호출로 교체할 때 그대로 유지할 수 있도록 맞춰져 있다.

const GEN_DELAY_MS: Record<ContentType, [number, number]> = {
  title: [280, 520],
  intro: [380, 620],
  outline: [320, 560],
  draft: [450, 750],
};

const TONE_ADJ: Record<Settings["tone"], string[]> = {
  전문적: ["체계적으로 정리한", "핵심만 짚은", "근거를 갖춘", "전문가 시각의"],
  친근한: ["편하게 풀어낸", "쉽고 다정하게 안내하는", "부담 없이 읽히는", "친구처럼 말해주는"],
  설득적: ["확실한 이유가 있는", "망설임을 없애주는", "결정을 도와주는", "믿음이 가는"],
  "정보 전달": ["꼭 필요한 정보만 담은", "핵심 정보를 정리한", "빠짐없이 정리한", "실용적인"],
  유머러스: ["재미있게 풀어낸", "웃으면서 읽는", "유쾌한", "가볍게 즐기는"],
};

const TONE_OPENER: Record<Settings["tone"], string[]> = {
  전문적: ["{topic}을(를) 제대로 이해하려면 몇 가지 핵심 개념부터 짚고 넘어가야 합니다.", "많은 분들이 {topic}에 대해 궁금해하지만, 정확한 기준 없이 접근하는 경우가 많습니다."],
  친근한: ["{topic}, 한 번쯤 궁금해하셨죠?", "요즘 {topic} 이야기가 여기저기서 들려오는데, 막상 시작하려니 막막하셨을 거예요."],
  설득적: ["{topic}을(를) 미루고 계셨다면, 지금이 바로 시작할 때입니다.", "{topic}, 제대로 알면 결과가 완전히 달라집니다."],
  "정보 전달": ["이 글에서는 {topic}에 대해 알아야 할 핵심 내용을 정리했습니다.", "{topic}과 관련해 자주 나오는 질문들을 모아 정리해 보았습니다."],
  유머러스: ["{topic}, 알고 보면 생각보다 훨씬 재미있는 이야기입니다.", "'{topic}이 대체 뭐길래?' 하셨다면, 오늘 그 답을 드릴게요."],
};

const TONE_CLOSER: Record<Settings["tone"], string[]> = {
  전문적: ["지금부터 핵심 기준을 하나씩 살펴보겠습니다.", "차근차근 정리해 드리겠습니다."],
  친근한: ["같이 하나씩 알아가 볼까요?", "어렵지 않으니 편하게 따라와 주세요."],
  설득적: ["더 늦기 전에 함께 시작해 보시죠.", "이 글을 끝까지 보시면 확신이 생길 거예요."],
  "정보 전달": ["필요한 부분만 골라 참고하셔도 좋습니다.", "핵심만 빠르게 확인해 보세요."],
  유머러스: ["부담 갖지 말고 가볍게 읽어보세요.", "생각보다 재밌을지도 몰라요."],
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function firstKeyword(keywords: string): string {
  const first = keywords.split(",").map((k) => k.trim()).filter(Boolean)[0];
  return first ?? "";
}

function targetPhrase(targetReader: string): string {
  return targetReader.trim() ? targetReader.trim() : "이 글을 찾은 분";
}

function fill(template: string, settings: Settings): string {
  const keyword = firstKeyword(settings.keywords);
  return template
    .replaceAll("{topic}", settings.topic.trim())
    .replaceAll("{keyword}", keyword || settings.topic.trim())
    .replaceAll("{target}", targetPhrase(settings.targetReader))
    .replaceAll("{adj}", pick(TONE_ADJ[settings.tone]));
}

function extraNote(settings: Settings): string {
  return settings.extraInstructions.trim() ? ` (${settings.extraInstructions.trim()} 반영)` : "";
}

function generateTitle(settings: Settings): string {
  const templates = [
    "{topic}, {adj} 완벽 가이드",
    "{keyword} 처음이라면 꼭 봐야 할 {topic} 안내서",
    "{target}을(를) 위한 {topic} 이야기",
    "{topic}에 대해 꼭 알아야 할 것들",
    "왜 지금 {topic}이 중요할까: {adj} 정리",
    "{topic}, 이렇게 시작하면 됩니다",
    "실패 없는 {topic} 선택법",
    "{keyword} 고민 끝! {topic} 총정리",
  ];
  return fill(pick(templates), settings);
}

function sentenceCountFor(length: Length): number {
  if (length === "짧게") return 2;
  if (length === "길게") return 5;
  return 3;
}

function generateIntro(settings: Settings): string {
  const opener = fill(pick(TONE_OPENER[settings.tone]), settings);
  const body = fill(
    pick([
      "{keyword}에 익숙하지 않아도 괜찮습니다. 기본 개념부터 차근차근 짚어드릴게요.",
      "{target}(이)라면 특히 도움이 될 만한 내용으로 준비했습니다.",
      "복잡하게 느껴질 수 있지만, 핵심만 알면 생각보다 간단합니다.",
      "이미 알고 계신 분도 다시 한번 점검하기 좋은 내용입니다.",
    ]),
    settings
  );
  const closer = fill(pick(TONE_CLOSER[settings.tone]), settings);

  const sentences = [opener, body, closer].slice(0, sentenceCountFor(settings.length));
  return sentences.join(" ") + extraNote(settings);
}

function generateOutline(settings: Settings): string {
  const itemCount = settings.length === "짧게" ? 3 : settings.length === "길게" ? 6 : 4;
  const keyword = firstKeyword(settings.keywords);
  const pool = [
    `{topic}이(가) 중요한 이유`,
    `${keyword ? keyword + " 기본 개념 정리" : "{topic} 기본 개념 정리"}`,
    `{target}이(가) 가장 궁금해하는 질문들`,
    `{topic} 시작 전 확인할 체크리스트`,
    `{adj} 실전 팁 모음`,
    `자주 하는 실수와 피하는 법`,
    `예산·수준별 추천 방법`,
    `꾸준히 이어가는 습관 만들기`,
    `마무리 — 나에게 맞는 방법 찾기`,
  ];
  const chosen = shuffle(pool).slice(0, itemCount);
  return chosen.map((line, i) => `${i + 1}. ${fill(line, settings)}`).join("\n") + extraNote(settings);
}

function paragraphCountFor(length: Length): number {
  if (length === "짧게") return 1;
  if (length === "길게") return 3;
  return 2;
}

function generateDraftParagraph(settings: Settings, index: number): string {
  const openers = [
    fill(pick(TONE_OPENER[settings.tone]), settings),
    fill("{topic}을(를) 처음 접하는 {target}(이)라면 어디서부터 시작해야 할지 막막할 수 있습니다.", settings),
    fill("{keyword}에 대한 이야기를 조금 더 깊이 들어가 보겠습니다.", settings),
  ];
  const bodies = [
    fill("가장 먼저 확인할 것은 기본 개념입니다. {adj} 방식으로 접근하면 훨씬 수월하게 이해할 수 있습니다.", settings),
    fill("실제로 적용할 때는 작은 것부터 하나씩 시도해 보는 것이 좋습니다. 처음부터 완벽할 필요는 없습니다.", settings),
    fill("{keyword}를 고려한다면, 본인의 상황과 목표에 맞춰 조정하는 과정이 꼭 필요합니다.", settings),
    fill("많은 분들이 놓치는 부분이 바로 여기입니다. 조금만 신경 쓰면 결과가 눈에 띄게 달라집니다.", settings),
  ];
  const closer = fill(pick(TONE_CLOSER[settings.tone]), settings);

  const lines = [pick(openers), pick(bodies)];
  if (index === paragraphCountFor(settings.length) - 1) lines.push(closer);
  return lines.join(" ");
}

function generateDraft(settings: Settings): string {
  const count = paragraphCountFor(settings.length);
  const paragraphs = Array.from({ length: count }, (_, i) => generateDraftParagraph(settings, i));
  return paragraphs.join("\n\n") + extraNote(settings);
}

function generateOne(type: ContentType, settings: Settings): string {
  switch (type) {
    case "title":
      return generateTitle(settings);
    case "intro":
      return generateIntro(settings);
    case "outline":
      return generateOutline(settings);
    case "draft":
      return generateDraft(settings);
  }
}

function delay(type: ContentType): Promise<void> {
  const [min, max] = GEN_DELAY_MS[type];
  const ms = min + Math.random() * (max - min);
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateContentType(type: ContentType, settings: Settings, count: number): Promise<string[]> {
  await delay(type);
  const seen = new Set<string>();
  const results: string[] = [];
  let guard = 0;
  while (results.length < count && guard < count * 6) {
    guard++;
    const text = generateOne(type, settings);
    if (seen.has(text)) continue;
    seen.add(text);
    results.push(text);
  }
  // 풀이 소진되면(제목 등 템플릿 수가 변형 개수보다 적을 때) 중복 허용하고 채운다.
  while (results.length < count) {
    results.push(generateOne(type, settings));
  }
  return results;
}

export async function regenerateVariant(type: ContentType, settings: Settings, avoidText: string): Promise<string> {
  await delay(type);
  let text = generateOne(type, settings);
  for (let attempt = 0; attempt < 3 && text === avoidText; attempt++) {
    text = generateOne(type, settings);
  }
  return text;
}
