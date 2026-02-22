import { NextRequest, NextResponse } from "next/server";
import { getPortfolioItems, savePortfolioItems } from "@/lib/portfolio";
import { isValidToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token || !(await isValidToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.ids)) {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  const { ids } = body as { ids: number[] };
  const items = getPortfolioItems();
  const itemMap = new Map(items.map((item) => [item.id, item]));
  const reordered = ids.map((id) => itemMap.get(id)).filter(Boolean) as typeof items;

  savePortfolioItems(reordered);
  return NextResponse.json({ success: true });
}
