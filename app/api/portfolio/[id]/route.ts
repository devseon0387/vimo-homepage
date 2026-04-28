import { NextResponse } from "next/server";

// Portfolio is now managed through the ERP system
export async function PUT() {
  return NextResponse.json(
    { error: "포트폴리오는 ERP에서 관리됩니다." },
    { status: 410 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { error: "포트폴리오는 ERP에서 관리됩니다." },
    { status: 410 }
  );
}
