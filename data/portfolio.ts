export type Category = "전체" | "광고" | "뮤직비디오" | "기업홍보" | "숏폼";

export interface PortfolioItem {
  id: number;
  title: string;
  category: Category;
  thumbnail: string;
  videoUrl: string;
  client: string;
  description: string;
}

export const categories: Category[] = [
  "전체",
  "광고",
  "뮤직비디오",
  "기업홍보",
  "숏폼",
];

