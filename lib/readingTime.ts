// 한국어 평균 읽기 속도 약 500자/분 (8.33자/초)
export const READ_CPS = 8.33;

export function countChars(text: string): number {
  return text.length;
}

export function formatCharCount(text: string): string {
  return `${countChars(text).toLocaleString("ko-KR")}자`;
}

export function estimateReadSeconds(text: string): number {
  return Math.max(1, Math.round(text.length / READ_CPS));
}

export function formatReadTime(text: string): string {
  const sec = estimateReadSeconds(text);
  if (sec < 60) return `약 ${sec}초`;
  const min = Math.round(sec / 60);
  return `약 ${min}분`;
}
