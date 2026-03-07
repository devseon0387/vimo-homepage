export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VideoProductionCompany",
    name: "VideoMoment",
    alternateName: "비디오모먼트",
    url: "https://videomoment.kr",
    description:
      "기업홍보, 정보성 콘텐츠, 예능형 콘텐츠, 모션그래픽까지 — 기획부터 완성까지 함께하는 영상 제작 프로덕션.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "서울특별시",
      addressRegion: "강남구",
      streetAddress: "테헤란로 123",
      addressCountry: "KR",
    },
    telephone: "02-1234-5678",
    email: "hello@videomoment.kr",
    sameAs: [
      "https://youtube.com",
      "https://instagram.com",
      "https://vimeo.com",
    ],
    knowsAbout: [
      "영상 제작",
      "기업홍보 영상",
      "정보성 콘텐츠",
      "예능형 콘텐츠",
      "모션그래픽",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
