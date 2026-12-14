// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { siteSettingsResponseSchema } from "@openrift/shared/contracts/site-settings";
import type { z } from "zod";

export type SiteSettingsResponse = z.infer<typeof siteSettingsResponseSchema>;
