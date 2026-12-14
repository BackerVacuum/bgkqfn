// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function skuKey(externalId: number, finish: string, language: string | null): string {
  return `${externalId}::${finish}::${language ?? ""}`;
}

export function marketplaceSkuKey(
  marketplace: string,
  externalId: number,
  finish: string,
  language: string | null,
): string {
  return `${marketplace}::${skuKey(externalId, finish, language)}`;
}
