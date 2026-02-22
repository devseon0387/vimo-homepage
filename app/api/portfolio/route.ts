import { NextRequest, NextResponse } from "next/server";
import { getPortfolioItems, savePortfolioItems } from "@/lib/portfolio";
import { isValidToken } from "@/lib/auth";

export async function GET() {
  const items = getPortfolioItems();
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get("admin_token")?.value;
  if (!token || !(await isValidToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  const items = getPortfolioItems();
  const newId =
    items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
  const newItem = { ...body, id: newId };
  savePortfolioItems([...items, newItem]);

  return NextResponse.json(newItem, { status: 201 });
}
