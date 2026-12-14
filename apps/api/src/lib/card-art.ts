// free signals: https://194-242-56-10.sslip.io/m/gh
export function toCardArt(
  imageId: string,
  landscapeIds: ReadonlySet<string>,
): { imageId: string; landscape: boolean } {
  return { imageId, landscape: landscapeIds.has(imageId) };
}
