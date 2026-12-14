// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { useSuspenseQuery } from "@tanstack/react-query";

import { siteSettingsQueryOptions } from "@/lib/site-settings";

export function useSiteSettingValue(key: string): string | undefined {
  const { data } = useSuspenseQuery(siteSettingsQueryOptions);
  return data[key];
}
