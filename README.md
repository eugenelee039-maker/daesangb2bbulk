# 대상다이브스 B2B 영업형 랜딩페이지

Next.js + React + Tailwind 기반으로 제작된 단일 랜딩페이지입니다.

## 포함 기능

- Hero / 신뢰 포인트 / 핵심 제품 / 산업별 적용 / 협업 프로세스 / 레퍼런스 / CTA / 상세 문의폼 / Footer
- 실명/비실명 고객군 버전 동시 구성 (`references` 데이터)
- 문의 폼 필수 항목 + 성공/실패 UI
- `mailto:eugene85@daesang.com` 즉시 연결
- `/api/inquiry` API route + Resend 실발송 연동(환경변수 기반)
- SEO 메타데이터, OG 태그, 키워드 반영

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

## 문의 메일 실발송 설정

1. `.env.example`를 복사해 `.env.local` 생성
2. 아래 값 설정

```bash
MAIL_TO=eugene85@daesang.com
MAIL_FROM=onboarding@resend.dev
RESEND_API_KEY=re_xxx
```

- `RESEND_API_KEY`가 있으면 `/api/inquiry`가 Resend API로 메일을 보냅니다.
- 없으면 폼은 접수 성공 메시지를 반환하되, 실제 메일 발송은 하지 않습니다.
