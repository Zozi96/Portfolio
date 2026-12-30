import { describe, expect, it } from "vitest";
import { createSalt, derive, encode, flippedBits, toBits } from "../pbkdf2";

describe("pbkdf2", () => {
  it("matches a hash produced by hash-forge 5.0.1", async () => {
    const stored =
      "pbkdf2_sha256$150000$a2c472145b0d1fa686362b8aa51b17f0$2be016f6d5a4c9b570c97b103cb88afc534c92b6cde17000af74bd43d9720e91";
    const salt = stored.split("$")[2];
    expect(encode(salt, await derive("production", salt))).toBe(stored);
  });

  it("creates 16-byte hex salts", () => {
    expect(createSalt()).toMatch(/^[0-9a-f]{32}$/);
  });

  it("reads bits most significant first and counts the flipped ones", () => {
    expect(toBits(new Uint8Array([0b10000001]))).toEqual([
      true, false, false, false, false, false, false, true,
    ]);
    expect(flippedBits(new Uint8Array([0b1111]), new Uint8Array([0b1001]))).toBe(2);
  });
});
