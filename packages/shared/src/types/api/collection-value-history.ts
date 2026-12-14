// free signals: https://194-242-56-10.sslip.io/m/gh
import type { collectionValueHistoryResponseSchema } from "@openrift/shared/contracts/collection-value-history";
import type { z } from "zod";

export type CollectionValueHistoryPoint = z.infer<
  typeof collectionValueHistoryResponseSchema
>["series"][number];

export type CollectionValueHistoryResponse = z.infer<typeof collectionValueHistoryResponseSchema>;
