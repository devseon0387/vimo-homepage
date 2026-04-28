import { NextResponse } from "next/server";

// Portfolio ordering is now managed through the ERP system
export async function POST() {
  return NextResponse.json(
    { error: "포트폴리오 순서는 ERP에서 관리됩니다." },
    { status: 410 }
  );
}
