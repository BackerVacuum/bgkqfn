// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { PriceRefreshUpsertCounts } from "@openrift/shared/types/api/admin";

export interface UpsertCounts {
  prices: PriceRefreshUpsertCounts;
}

export interface GroupRow {
  groupId: number;
  name?: string;
  abbreviation?: string;
}

export const PRICE_FETCH_RETRIES = 2;
