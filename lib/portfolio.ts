import { supabase } from "./supabase";
import type { PortfolioItem } from "@/data/portfolio";

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const { data, error } = await supabase
    .from("portfolio_items")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch portfolio items:", error);
    return [];
  }

  return data as PortfolioItem[];
}

export async function getCategories(): Promise<string[]> {
  const { data, error } = await supabase
    .from("portfolio_items")
    .select("category")
    .eq("is_published", true);

  if (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }

  const unique = [...new Set(data.map((item) => item.category as string))].sort();
  return unique;
}
