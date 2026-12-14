// free signals: https://194-242-56-10.sslip.io/m/gh
import { createMediaQueryHook } from "@/hooks/create-media-query-hook";

export const useIsLandscape = createMediaQueryHook("(orientation: landscape)", false);
