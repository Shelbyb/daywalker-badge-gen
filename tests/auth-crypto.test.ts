import { afterEach, describe, expect, it } from "vitest";
import { decrypt, encrypt } from "@/lib/auth-crypto";

const original = process.env.AUTH_ENCRYPTION_KEY;

afterEach(() => {
  if (original === undefined) delete process.env.AUTH_ENCRYPTION_KEY;
  else process.env.AUTH_ENCRYPTION_KEY = original;
});

describe("OAuth token encryption", () => {
  it("round-trips plaintext with authenticated encryption", () => {
    process.env.AUTH_ENCRYPTION_KEY = "test-only-key";
    const encrypted = encrypt("github-token");
    expect(encrypted).not.toContain("github-token");
    expect(decrypt(encrypted)).toBe("github-token");
  });

  it("rejects tampered ciphertext", () => {
    process.env.AUTH_ENCRYPTION_KEY = "test-only-key";
    const encrypted = encrypt("github-token");
    const [iv, tag, data] = encrypted.split(".");
    const replacement = data[0] === "A" ? "B" : "A";
    expect(() => decrypt(`${iv}.${tag}.${replacement}${data.slice(1)}`)).toThrow();
  });

  it("requires an encryption key", () => {
    delete process.env.AUTH_ENCRYPTION_KEY;
    expect(() => encrypt("github-token")).toThrow("AUTH_ENCRYPTION_KEY is required");
  });
});
