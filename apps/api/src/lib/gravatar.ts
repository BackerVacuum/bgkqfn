// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createHash } from "node:crypto";

/** Must match the client's hashing exactly, or the same email produces different hashes. */
export function gravatarHashForEmail(email: string): string {
  return createHash("sha256").update(email.trim().toLowerCase()).digest("hex");
}
