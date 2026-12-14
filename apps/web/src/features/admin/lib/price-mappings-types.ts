// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export interface SourceMappingConfig {
  source: string;
  displayName: string;
  shortName: string;
  productUrl: (id: number, language?: string | null) => string;
}
