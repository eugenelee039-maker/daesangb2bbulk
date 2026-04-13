import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://daesang-dives-b2b.example.com"),
  title: "대상다이브스 | 커피·디저트 소재 B2B 솔루션",
  description:
    "대상다이브스의 커피농축액, 커피추출액, 인스턴트커피, 식물성크림분말, 유크림분말, 벌크형잼까지 제조사 맞춤형 B2B 식품소재를 제안합니다.",
  keywords: [
    "대상다이브스",
    "커피농축액",
    "커피추출액",
    "인스턴트커피",
    "식물성크림분말",
    "유크림분말",
    "벌크형잼",
    "B2B 식품소재",
    "커피음료 원료",
    "믹스커피 원료"
  ],
  openGraph: {
    title: "대상다이브스 | 커피·디저트 소재 B2B 솔루션",
    description:
      "커피농축액부터 크림분말, 인스턴트커피, 벌크형잼까지. 제조사 맞춤형 소재 제안과 상담을 제공합니다.",
    type: "website",
    locale: "ko_KR",
    url: "https://daesang-dives-b2b.example.com",
    siteName: "대상다이브스 B2B",
    images: [
      {
        url: "https://daesangdives.com",
        width: 1200,
        height: 630,
        alt: "대상다이브스 B2B 홈페이지"
      }
    ]
  },
  alternates: {
    canonical: "https://daesang-dives-b2b.example.com"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
