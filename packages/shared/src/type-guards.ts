// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
