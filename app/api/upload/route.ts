import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { isValidToken } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const { success } = rateLimit({ key: `upload:${ip}`, limit: 20, windowMs: 60 * 1000 });
  if (!success) {
    return NextResponse.json(
      { error: "업로드 요청이 너무 많습니다. 잠시 후 다시 시도해주세요." },
      { status: 429 }
    );
  }

  const token = request.cookies.get("admin_token")?.value;
  if (!token || !(await isValidToken(token))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
    "image/gif",
    "video/mp4",
    "video/webm",
  ];
  const MAX_SIZE_IMAGE = 10 * 1024 * 1024; // 10MB
  const MAX_SIZE_VIDEO = 500 * 1024 * 1024; // 500MB

  const formData = await request.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "파일이 없습니다." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: "허용되지 않는 파일 형식입니다. (이미지: jpg, png, webp, avif, gif / 영상: mp4, webm)" },
      { status: 400 }
    );
  }

  const maxSize = file.type.startsWith("video/") ? MAX_SIZE_VIDEO : MAX_SIZE_IMAGE;
  if (file.size > maxSize) {
    const limitMB = Math.round(maxSize / (1024 * 1024));
    return NextResponse.json(
      { error: `파일 크기가 ${limitMB}MB를 초과합니다.` },
      { status: 400 }
    );
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const timestamp = Date.now();
  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const safeName = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9._-]/g, "_");
  const filename = `${timestamp}_${safeName}.${ext}`;
  const filepath = path.join(uploadsDir, filename);

  const bytes = await file.arrayBuffer();
  fs.writeFileSync(filepath, Buffer.from(bytes));

  return NextResponse.json({ url: `/uploads/${filename}` });
}
