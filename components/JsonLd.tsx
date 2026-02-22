export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VideoProductionCompany",
    name: "VideoMoment",
    alternateName: "비디오모먼트",
    url: "https://videomoment.kr",
    description:
      "광고, 뮤직비디오, 기업홍보 영상까지 — 클라이언트의 이야기를 시네마틱 영상으로 담아냅니다.",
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
      "광고 영상",
      "뮤직비디오",
      "기업홍보 영상",
      "다큐멘터리",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
