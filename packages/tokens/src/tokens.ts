import { createHmac, timingSafeEqual } from "node:crypto";

const COMPUTER_TOKEN_PREFIX = "computer:";

export function deriveComputerToken(
  masterSecret: string,
  userId: string,
): string {
  return createHmac("sha256", masterSecret)
    .update(`${COMPUTER_TOKEN_PREFIX}${userId}`)
    .digest("hex");
}

export function verifyComputerToken(
  masterSecret: string,
  userId: string,
  token: string,
): boolean {
  const expected = deriveComputerToken(masterSecret, userId);
  const expectedBuf = Buffer.from(expected, "hex");
  const tokenBuf = Buffer.from(token, "hex");
  if (expectedBuf.length !== tokenBuf.length) return false;
  return timingSafeEqual(expectedBuf, tokenBuf);
}
