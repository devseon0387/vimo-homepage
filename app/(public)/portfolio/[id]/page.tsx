import { Metadata } from "next";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { PortfolioItem } from "@/data/portfolio";
import { getYoutubeThumbnail, getYoutubeEmbedUrl } from "@/data/portfolio";
import PortfolioDetailClient from "./PortfolioDetailClient";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

async function getItem(id: string): Promise<PortfolioItem | null> {
  const { data, error } = await supabase
    .from("portfolio_items")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .single();

  if (error) return null;
  return data as PortfolioItem;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = await getItem(id);
  if (!item) return { title: "작품을 찾을 수 없습니다" };

  const thumbnail = getYoutubeThumbnail(item.youtube_url);

  return {
    title: `${item.title} | VideoMoment`,
    description: item.description || `${item.client} - ${item.category} | 비디오모먼트 포트폴리오`,
    openGraph: {
      title: `${item.title} | VideoMoment`,
      description: item.description || `${item.client} - ${item.category}`,
      images: thumbnail ? [{ url: thumbnail, width: 1280, height: 720, alt: item.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.title} | VideoMoment`,
      images: thumbnail ? [thumbnail] : [],
    },
  };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { id } = await params;
  const item = await getItem(id);
  if (!item) notFound();

  const embedUrl = getYoutubeEmbedUrl(item.youtube_url);
  const thumbnail = getYoutubeThumbnail(item.youtube_url);

  return <PortfolioDetailClient item={item} embedUrl={embedUrl} thumbnail={thumbnail} />;
}
