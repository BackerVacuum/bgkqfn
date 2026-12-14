// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createMediaQueryHook } from "@/hooks/create-media-query-hook";
import { MOBILE_QUERY } from "@/lib/media-query";

export const useIsMobile = createMediaQueryHook(MOBILE_QUERY, false);
