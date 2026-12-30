/** hash-forge's minimum for `pbkdf2_sha256`. */
export const ITERATIONS = 150_000;

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

/** A random 16-byte salt, hex-encoded the way hash-forge stores it. */
export const createSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));

/**
 * Derives the 32-byte key hash-forge stores for `pbkdf2_sha256`. The library
 * salts with the hex string itself, not with the bytes it stands for.
 */
export async function derive(text: string, salt: string): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(text), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: ITERATIONS },
    key,
    256,
  );
  return new Uint8Array(bits);
}

/** `pbkdf2_sha256$<iterations>$<hex salt>$<hex hash>` */
export function encode(salt: string, digest: Uint8Array): string {
  return `pbkdf2_sha256$${ITERATIONS}$${salt}$${toHex(digest)}`;
}

export function toBits(digest: Uint8Array): boolean[] {
  return Array.from(digest).flatMap((byte) =>
    Array.from({ length: 8 }, (_, bit) => ((byte >> (7 - bit)) & 1) === 1),
  );
}

export function flippedBits(a: Uint8Array, b: Uint8Array): number {
  const before = toBits(a);
  return toBits(b).filter((bit, index) => bit !== before[index]).length;
}
