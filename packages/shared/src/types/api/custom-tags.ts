// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { customTagsResponseSchema } from "@openrift/shared/contracts/custom-tags";
import type { z } from "zod";

export type CustomTagsResponse = z.infer<typeof customTagsResponseSchema>;
