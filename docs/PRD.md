# PRD: FlashDeck - 스페이스드 리피티션 플래시카드 학습

## 서비스 개요
학생과 자격증 준비생을 위한 스마트 플래시카드 앱. SM-2 알고리즘 기반 스페이스드 리피티션으로 효율적인 암기 학습 지원.

## 타겟 사용자 페르소나
- **강준혁 (의대생, 23세)**: 방대한 의학 용어를 반복 학습해야 함. Anki는 UI가 구식이고 복잡.
- **윤서연 (공무원 시험 준비생, 26세)**: 법령/역사 암기를 효율적으로 하고 싶음. 복습 주기 자동 계산 필요.

## 핵심 기능 (MoSCoW)

### Must Have
- 덱(Deck) 생성/삭제 (주제별 카드 묶음)
- 플래시카드 생성 (앞면 질문 / 뒷면 답변)
- 학습 세션 (카드 뒤집기 → 기억 여부 평가)
- SM-2 알고리즘으로 다음 복습 날짜 자동 계산

### Should Have
- 오늘의 복습 카드 목록
- 학습 진행률 통계 (덱별 마스터 %)
- 카드 검색

### Could Have
- 마크다운 지원 (수식, 코드 블록)
- 이미지 첨부
- 덱 공유/내보내기 (JSON)

### Won't Have (이번 MVP)
- AI 카드 자동 생성
- 음성 학습
- 협업 덱

## 기술 스택
- **Frontend**: Next.js 15 App Router + TypeScript + Tailwind CSS
- **UI 컴포넌트**: shadcn/ui
- **Database**: SQLite (better-sqlite3 + Drizzle ORM)
- **알고리즘**: SM-2 (직접 구현)

## 데이터 모델

```sql
decks: id, name, description, color, createdAt
cards: id, deckId, front, back, createdAt, updatedAt
reviews: id, cardId, interval, repetitions, easeFactor, nextReviewDate, lastReviewDate
```

## SM-2 알고리즘 요약
- 평가: 0(완전 망각) ~ 5(완벽 기억)
- 평가 < 3: 다음 날 재복습
- 평가 >= 3: interval *= easeFactor 로 다음 날짜 계산
- easeFactor 초기값: 2.5

## 비기능 요구사항
- 오프라인 우선 (SQLite)
- 모바일 반응형
- TypeScript strict mode
