# 블로그 콘텐츠 생성기

주제 하나로 제목·도입부·본문 개요·본문 초안을 한 번에 만드는 개인용 로컬 도구입니다. 자세한 요구사항은 `PRD.md`를 참고하세요.

실제 Claude API(Anthropic SDK, 서버사이드)로 콘텐츠를 생성합니다. 타입(제목/도입부/본문 개요/본문 초안)마다 다른 모델을 선택할 수 있고, 호출이 실패하면 목업으로 대체하지 않고 해당 카드/타입에 에러와 재시도 버튼을 표시합니다. 즐겨찾기·생성 기록은 브라우저 `localStorage`에만 저장됩니다.

## 실행

```bash
npm install
cp .env.example .env.local   # ANTHROPIC_API_KEY 입력
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인합니다. `.env.local`이 없거나 키가 비어 있으면 사이드바에 "API 키가 설정되지 않았어요"가 표시되고, 생성 시도 시 에러 상태로 안내합니다.

```bash
npm run build   # 프로덕션 빌드
npm run lint    # ESLint
```

## 기술 스택

Next.js (App Router) + TypeScript, `@anthropic-ai/sdk`(서버 전용, `import "server-only"` 가드), CSS Modules(`mbti-color-palette` 컨벤션), `localStorage`. 테스트 프레임워크는 사용하지 않습니다(레포 컨벤션).
