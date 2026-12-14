// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useSuspenseQuery } from "@tanstack/react-query";

import { adminUsersQueryOptions } from "@/features/admin/lib/admin-users-queries";

export function useAdminUsers() {
  return useSuspenseQuery(adminUsersQueryOptions);
}
