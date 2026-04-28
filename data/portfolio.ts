export type Category = string;

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  client: string;
  description: string;
}
