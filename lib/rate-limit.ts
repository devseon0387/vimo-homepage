// 인메모리 슬라이딩 윈도우 Rate Limiter
const store = new Map<string, number[]>();

// 오래된 엔트리 주기적 정리 (5분마다)
let lastCleanup = Date.now();
const CLEANUP_INTERVAL = 5 * 60 * 1000;

function cleanup(windowMs: number) {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;
  lastCleanup = now;
  for (const [key, timestamps] of store) {
    const valid = timestamps.filter((t) => now - t < windowMs);
    if (valid.length === 0) store.delete(key);
    else store.set(key, valid);
  }
}

export function rateLimit({
  key,
  limit,
  windowMs,
}: {
  key: string;
  limit: number;
  windowMs: number;
}): { success: boolean; remaining: number } {
  const now = Date.now();
  cleanup(windowMs);

  const timestamps = store.get(key) ?? [];
  const valid = timestamps.filter((t) => now - t < windowMs);

  if (valid.length >= limit) {
    store.set(key, valid);
    return { success: false, remaining: 0 };
  }

  valid.push(now);
  store.set(key, valid);
  return { success: true, remaining: limit - valid.length };
}
