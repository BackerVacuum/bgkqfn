// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query";

import { latestJobRunQueryOptions } from "@/features/admin/lib/job-runs-queries";

export function useLatestJobRun(kind: string) {
  return useQuery(latestJobRunQueryOptions(kind));
}
