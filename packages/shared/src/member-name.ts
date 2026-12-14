// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function memberNameEnglish(name: string | null | undefined, closed?: boolean): string {
  if (closed) {
    return "Former member";
  }
  return name?.trim() || "Unnamed member";
}
