// Web Crypto API 기반 HMAC-SHA256 인증 (Edge Runtime + Node.js 모두 호환)
const encoder = new TextEncoder();

function hexToUint8Array(hex: string): Uint8Array {
  const arr = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    arr[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return arr;
}

function arrayBufferToHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return globalThis.crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function createToken(): Promise<string> {
  const secret = process.env.AUTH_SECRET!;
  const timestamp = Date.now().toString();
  const key = await getHmacKey(secret);
  const sigBuffer = await globalThis.crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(timestamp)
  );
  return `${timestamp}.${arrayBufferToHex(sigBuffer)}`;
}

export async function isValidToken(token: string): Promise<boolean> {
  const secret = process.env.AUTH_SECRET;
  if (!secret || !token) return false;

  const dotIndex = token.indexOf(".");
  if (dotIndex === -1) return false;

  const timestamp = token.slice(0, dotIndex);
  const sigHex = token.slice(dotIndex + 1);
  if (!timestamp || !sigHex) return false;

  // 24시간 만료 체크
  const ts = parseInt(timestamp, 10);
  if (isNaN(ts) || Date.now() - ts > 24 * 60 * 60 * 1000) return false;

  try {
    const key = await getHmacKey(secret);
    const sigBytes = hexToUint8Array(sigHex);
    return await globalThis.crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes.buffer as ArrayBuffer,
      encoder.encode(timestamp)
    );
  } catch {
    return false;
  }
}
