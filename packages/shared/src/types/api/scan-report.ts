// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { scanReportResponseSchema } from "@openrift/shared/contracts/scan-reports";
import type { z } from "zod";

export type ScanReportResponse = z.infer<typeof scanReportResponseSchema>;
