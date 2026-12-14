// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ErrorCode } from "../../error-codes.js";

export interface ApiErrorResponse {
  error: string;
  code: ErrorCode;
  details?: unknown;
}
