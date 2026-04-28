import { NextResponse } from "next/server";
import { getPortfolioItems } from "@/lib/portfolio";

export async function GET() {
  const items = await getPortfolioItems();
  return NextResponse.json(items);
}
