// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { clampPageLimit } from "../../../lib/xid-watermark.js";

const COPIES_PAGE_MAX = 5000;

export function clampCopiesLimit(limit?: number): number {
  return clampPageLimit(limit, COPIES_PAGE_MAX);
}
