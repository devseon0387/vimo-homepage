import { supabase } from '@/lib/supabase';
import type { PortfolioItem } from '@/data/portfolio';

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

function youtubeToThumbnail(url: string): string {
  const id = extractYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : '';
}

function youtubeToEmbed(url: string): string {
  const id = extractYouTubeId(url);
  return id ? `https://www.youtube.com/embed/${id}` : url;
}

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const { data, error } = await supabase
    .from('portfolio_items')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error || !data) return [];

  return data.map((row) => ({
    id: row.id,
    title: row.title ?? '',
    category: row.category ?? '기타',
    thumbnail: youtubeToThumbnail(row.youtube_url ?? ''),
    videoUrl: youtubeToEmbed(row.youtube_url ?? ''),
    client: row.client ?? '',
    description: row.description ?? '',
  }));
}

/** 공개된 포트폴리오에서 사용 중인 카테고리 목록 (중복 제거) */
export async function getPortfolioCategories(): Promise<string[]> {
  const { data, error } = await supabase
    .from('portfolio_items')
    .select('category')
    .eq('is_published', true);

  if (error || !data) return [];

  const unique = Array.from(new Set(
    data.map(r => r.category).filter(Boolean) as string[]
  ));
  return unique;
}
