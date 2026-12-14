// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type {
  claimReferralResponseSchema,
  referralSummaryResponseSchema,
} from "@openrift/shared/contracts/referrals";
import type { z } from "zod";

export type ReferralSummaryResponse = z.infer<typeof referralSummaryResponseSchema>;

export type ClaimReferralResponse = z.infer<typeof claimReferralResponseSchema>;
