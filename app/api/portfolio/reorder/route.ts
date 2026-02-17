import { NextRequest, NextResponse } from "next/server";
import { getPortfolioItems, savePortfolioItems } from "@/lib/portfolio";
import { isValidToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token || !(await isValidToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { ids } = await request.json() as { ids: number[] };
  const items = getPortfolioItems();
  const itemMap = new Map(items.map((item) => [item.id, item]));
  const reordered = ids.map((id) => itemMap.get(id)).filter(Boolean) as typeof items;

  savePortfolioItems(reordered);
  return NextResponse.json({ success: true });
}
