import { NextRequest, NextResponse } from "next/server";
import { getPortfolioItems, savePortfolioItems } from "@/lib/portfolio";
import { isValidToken } from "@/lib/auth";

type Params = Promise<{ id: string }>;

async function checkAuth(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get("admin_token")?.value;
  return !!token && (await isValidToken(token));
}

export async function PUT(
  request: NextRequest,
  segmentData: { params: Params }
) {
  if (!(await checkAuth(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: idStr } = await segmentData.params;
  const id = parseInt(idStr);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  const items = getPortfolioItems();
  const index = items.findIndex((i) => i.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  items[index] = { ...items[index], ...body, id };
  savePortfolioItems(items);

  return NextResponse.json(items[index]);
}

export async function DELETE(
  request: NextRequest,
  segmentData: { params: Params }
) {
  if (!(await checkAuth(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: idStr } = await segmentData.params;
  const id = parseInt(idStr);
  const items = getPortfolioItems();
  const filtered = items.filter((i) => i.id !== id);

  if (filtered.length === items.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  savePortfolioItems(filtered);
  return NextResponse.json({ success: true });
}
