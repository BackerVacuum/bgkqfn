// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { adminFormatsContract } from "@openrift/shared/contracts/admin/formats";
import { MINUTE_MS } from "@openrift/shared/format-date";
import { useQuery } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";

import { adminKeys } from "@/features/admin/lib/admin-query-keys";
import { withCookies } from "@/lib/server-fns/middleware";
import { apiOrpcClient } from "@/lib/server-fns/orpc-client";

const fetchFormatsFn = createServerFn({ method: "GET" })
  .middleware([withCookies])
  .handler(({ context }): Promise<{ formats: { id: string; name: string }[] }> =>
    apiOrpcClient(adminFormatsContract, context.cookie).list(),
  );

export function useFormats() {
  return useQuery({
    queryKey: adminKeys.formats,
    queryFn: async () => {
      const data = await fetchFormatsFn();
      return data.formats;
    },
    staleTime: 30 * MINUTE_MS,
  });
}
