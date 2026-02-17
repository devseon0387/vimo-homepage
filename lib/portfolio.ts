import fs from "fs";
import path from "path";
import type { PortfolioItem } from "@/data/portfolio";

const DATA_FILE = path.join(process.cwd(), "data", "portfolio.json");

export function getPortfolioItems(): PortfolioItem[] {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw) as PortfolioItem[];
}

export function savePortfolioItems(items: PortfolioItem[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), "utf-8");
}
