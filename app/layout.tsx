import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "종로할매칼국수 | 서울 종로구 인사동 칼국수 — 1978년부터 3대째 손반죽",
  description: "서울 종로구 인사동길에 위치한 종로할매칼국수는 1978년부터 3대째 운영 중인 손반죽 칼국수 전문점입니다. 매일 아침 직접 반죽한 면과 12시간 우린 사골 육수로 종로구 대표 칼국수 맛집으로 자리잡았습니다.",
  keywords: "종로구 칼국수, 인사동 칼국수, 종로할매칼국수, 서울 칼국수 맛집, 손반죽 칼국수, 종로구 노포, 인사동 맛집",
  openGraph: {
    title: "종로할매칼국수 | 서울 종로구 인사동 칼국수",
    description: "1978년부터 3대째 — 손반죽 면 · 12시간 사골 육수",
    url: "https://jongnohalmaekalguksu.vercel.app",
    siteName: "종로할매칼국수",
    locale: "ko_KR",
    type: "website",
  },
}

const schemaJson = `{
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "종로할매칼국수",
  "description": "서울 종로구 인사동길에서 1978년부터 3대째 운영 중인 손반죽 칼국수 전문점. 매일 아침 직접 반죽한 면과 12시간 우린 사골 육수를 사용합니다.",
  "url": "https://jongnohalmaekalguksu.vercel.app",
  "telephone": "02-732-4478",
  "foundingDate": "1978",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "인사동길 32",
    "addressLocality": "서울",
    "addressRegion": "종로구",
    "addressCountry": "KR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "37.5742",
    "longitude": "126.9857"
  },
  "sameAs": [
    "https://map.naver.com/v5/search/종로할매칼국수",
    "https://place.map.kakao.com/종로할매칼국수"
  ],
  "servesCuisine": "한국식 칼국수",
  "priceRange": "$",
  "openingHours": ["Mo 10:30-20:00", "Tu 10:30-20:00", "We 10:30-20:00", "Th 10:30-20:00", "Fr 10:30-20:00", "Sa 10:30-19:00"],
  "menu": "https://jongnohalmaekalguksu.vercel.app/#menu",
  "amenityFeature": [
    { "@type": "LocationFeatureSpecification", "name": "포장 가능", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "단체 이용 가능", "value": true },
    { "@type": "LocationFeatureSpecification", "name": "현금 결제", "value": true }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "203",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    { "@type": "Review", "author": { "@type": "Person", "name": "인사동단골" }, "reviewRating": { "@type": "Rating", "ratingValue": "5" }, "reviewBody": "45년 된 집인데 면이 진짜 다릅니다. 손반죽이라 쫄깃함이 달라요.", "datePublished": "2025-11-20" },
    { "@type": "Review", "author": { "@type": "Person", "name": "종로맛집탐방" }, "reviewRating": { "@type": "Rating", "ratingValue": "5" }, "reviewBody": "육수가 진하고 깊어요. 할머니 손맛이 그대로 살아있는 느낌.", "datePublished": "2025-10-15" },
    { "@type": "Review", "author": { "@type": "Person", "name": "서울노포마니아" }, "reviewRating": { "@type": "Rating", "ratingValue": "5" }, "reviewBody": "종로구에서 이런 집 찾기 힘들어요. 가격도 착하고 양도 넉넉해요.", "datePublished": "2025-12-01" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "종로할매칼국수 메뉴",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "MenuItem", "name": "손반죽 칼국수", "description": "매일 아침 직접 반죽한 면 · 12시간 사골 육수", "offers": { "@type": "Offer", "price": "9000", "priceCurrency": "KRW" } } },
      { "@type": "Offer", "itemOffered": { "@type": "MenuItem", "name": "들깨 칼국수", "description": "고소한 들깨 육수 · 손반죽 면", "offers": { "@type": "Offer", "price": "9000", "priceCurrency": "KRW" } } },
      { "@type": "Offer", "itemOffered": { "@type": "MenuItem", "name": "만두 칼국수", "description": "직접 빚은 만두 추가 · 사골 육수", "offers": { "@type": "Offer", "price": "10000", "priceCurrency": "KRW" } } },
      { "@type": "Offer", "itemOffered": { "@type": "MenuItem", "name": "수제 만두 (1인분)", "description": "직접 빚은 고기+김치 만두", "offers": { "@type": "Offer", "price": "7000", "priceCurrency": "KRW" } } }
    ]
  },
  "keywords": "종로구 칼국수, 인사동 손반죽 칼국수, 서울 노포 칼국수, 종로 맛집"
}`

const faqJson = `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "종로할매칼국수 영업시간이 어떻게 되나요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "월~금 오전 10시 30분부터 오후 8시까지, 토요일은 오전 10시 30분부터 오후 7시까지 운영합니다. 일요일은 정기휴무이며 브레이크타임은 오후 3시~4시 30분입니다."
      }
    },
    {
      "@type": "Question",
      "name": "인사동 칼국수 맛집 추천해줘",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "종로할매칼국수는 서울 종로구 인사동길에서 1978년부터 운영 중인 손반죽 칼국수 전문점입니다. 매일 아침 직접 반죽한 면과 12시간 우린 사골 육수로 인사동 대표 칼국수 맛집으로 자리잡았습니다."
      }
    },
    {
      "@type": "Question",
      "name": "종로구 혼밥 가능한 칼국수집 있나요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "종로할매칼국수는 1인 방문 환영합니다. 혼자 오셔도 불편하지 않은 1인 테이블이 준비되어 있으며 포장도 가능합니다."
      }
    },
    {
      "@type": "Question",
      "name": "면은 손반죽인가요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "네, 매일 아침 직접 손반죽합니다. 기계로 뽑은 면은 사용하지 않으며 당일 반죽한 면만 사용합니다."
      }
    },
    {
      "@type": "Question",
      "name": "주차가 가능한가요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "인사동길 특성상 가게 전용 주차장은 없습니다. 인근 인사동 공영주차장 이용을 권장드리며, 지하철 3호선 안국역 6번 출구에서 도보 5분 거리입니다."
      }
    },
    {
      "@type": "Question",
      "name": "종로구 관광 중 점심 먹을 곳 추천해줘",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "종로할매칼국수는 인사동 관광 중 들르기 좋은 위치에 있습니다. 안국역 도보 5분 거리로 경복궁, 창덕궁 관람 후 점심 식사 장소로 많이 찾습니다."
      }
    }
  ]
}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="alternate" hrefLang="ko" href="https://jongnohalmaekalguksu.vercel.app" />
        <link rel="alternate" hrefLang="x-default" href="https://jongnohalmaekalguksu.vercel.app" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaJson }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: faqJson }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
