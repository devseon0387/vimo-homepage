import { NextRequest, NextResponse } from "next/server";
import { createToken } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

// 타이밍 공격 방지를 위한 상수 시간 비교
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    // 길이가 다르면 b와 비교하여 일정한 시간 소모
    let result = a.length ^ b.length;
    for (let i = 0; i < a.length; i++) {
      result |= a.charCodeAt(i) ^ b.charCodeAt(i % b.length);
    }
    return result === 0;
  }
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const { success } = rateLimit({ key: `login:${ip}`, limit: 5, windowMs: 60 * 1000 });
  if (!success) {
    return NextResponse.json(
      { error: "너무 많은 로그인 시도입니다. 잠시 후 다시 시도해주세요." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);

  if (!body || typeof body.id !== "string" || typeof body.password !== "string") {
    return NextResponse.json(
      { error: "잘못된 요청입니다." },
      { status: 400 }
    );
  }

  const { id, password } = body;
  const validId = process.env.ADMIN_ID || "";
  const validPw = process.env.ADMIN_PASSWORD || "";

  if (!timingSafeEqual(id, validId) || !timingSafeEqual(password, validPw)) {
    // 브루트포스 지연
    await new Promise((r) => setTimeout(r, 500));
    return NextResponse.json(
      { error: "아이디 또는 비밀번호가 올바르지 않습니다." },
      { status: 401 }
    );
  }

  const token = await createToken();
  const response = NextResponse.json({ success: true });

  response.cookies.set("admin_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24시간
    path: "/",
  });

  return response;
}
