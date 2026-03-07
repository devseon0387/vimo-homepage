export type Category = "전체" | "광고" | "뮤직비디오" | "기업홍보" | "숏폼" | "정보성" | "예능형" | "기타";

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  client: string;
  category: Category;
  youtube_url: string;
  is_published: boolean;
  display_order: number;
  completed_at: string | null;
  tags: string[];
  partner_id: string | null;
  created_at: string;
  updated_at: string;
  thumbnail?: string;
}

export const categories: Category[] = [
  "전체",
  "광고",
  "뮤직비디오",
  "기업홍보",
  "숏폼",
  "정보성",
  "예능형",
  "기타",
];

export function getYoutubeVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?\s]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function getYoutubeThumbnail(url: string, quality: "maxres" | "hq" = "maxres"): string {
  const videoId = getYoutubeVideoId(url);
  if (!videoId) return "";
  return `https://img.youtube.com/vi/${videoId}/${quality === "maxres" ? "maxresdefault" : "hqdefault"}.jpg`;
}

export function getYoutubeEmbedUrl(url: string): string {
  const videoId = getYoutubeVideoId(url);
  if (!videoId) return url;
  return `https://www.youtube.com/embed/${videoId}`;
}
