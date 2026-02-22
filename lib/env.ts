// 서버 전용 환경 변수 검증 — 앱 시작 시 누락된 변수를 즉시 감지
const requiredServerEnvs = [
  "AUTH_SECRET",
  "ADMIN_ID",
  "ADMIN_PASSWORD",
] as const;

export function validateEnv() {
  const missing = requiredServerEnvs.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
  }
}
