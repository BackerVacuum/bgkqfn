// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function omitZeroCompletion<T extends { percent: number }>(entries: T[]): T[] {
  return entries.filter((entry) => entry.percent > 0);
}
