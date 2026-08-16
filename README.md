# 블로그 콘텐츠 생성기

주제 하나로 제목·도입부·본문 개요·본문 초안을 한 번에 만드는 개인용 로컬 도구입니다. 자세한 요구사항은 `PRD.md`를 참고하세요.

이번 단계는 **목업 우선(mock-first)** 구현입니다. 실제 Claude API 연동 없이 `lib/mockGenerator.ts`가 입력값(주제/키워드/톤/타겟 독자/길이)을 반영한 예시 텍스트를 로컬에서 생성합니다. 즐겨찾기·생성 기록은 브라우저 `localStorage`에만 저장됩니다.

## 실행

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인합니다.

```bash
npm run build   # 프로덕션 빌드
npm run lint    # ESLint
```

## 기술 스택

Next.js (App Router) + TypeScript, CSS Modules(`mbti-color-palette` 컨벤션), `localStorage`. 테스트 프레임워크는 사용하지 않습니다(레포 컨벤션).
