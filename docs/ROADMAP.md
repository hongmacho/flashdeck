# ROADMAP: FlashDeck

## Sprint 0: 프로젝트 셋업
- [ ] `npx create-next-app@latest` (TypeScript, Tailwind, App Router)
- [ ] shadcn/ui 초기화
- [ ] Drizzle ORM + better-sqlite3 설치
- [ ] .env.local, .gitignore 설정

## Sprint 1: 데이터 모델 + DB 셋업
- [ ] Drizzle 스키마 정의 (decks, cards, reviews)
- [ ] DB 마이그레이션 실행
- [ ] Repository 패턴 구현 (deckRepository, cardRepository, reviewRepository)
- [ ] SM-2 알고리즘 구현 (lib/sm2.ts)

## Sprint 2: 핵심 기능 구현
- [ ] 덱 목록 페이지 (/) - 덱 생성/삭제
- [ ] 덱 상세 페이지 (/deck/[id]) - 카드 목록 + 통계
- [ ] 카드 생성/수정 Form (앞면/뒷면)
- [ ] 학습 세션 페이지 (/deck/[id]/study) - 카드 뒤집기
- [ ] 기억 평가 버튼 (다시/어려움/보통/쉬움)
- [ ] SM-2 기반 다음 복습일 계산 + 저장

## Sprint 3: UI/UX
- [ ] 카드 플립 애니메이션 (CSS 3D transform)
- [ ] 오늘의 복습 카드 배지 (덱 목록에 표시)
- [ ] 학습 진행률 Progress Bar
- [ ] 덱별 색상 구분
- [ ] 모바일 반응형

## Sprint 4: 품질
- [ ] `tsc --noEmit`
- [ ] ESLint
- [ ] `npm run build`

## Sprint 5: GitHub Push
- [ ] git init + 초기 커밋
- [ ] `gh repo create flashdeck --public`
- [ ] git push origin main
