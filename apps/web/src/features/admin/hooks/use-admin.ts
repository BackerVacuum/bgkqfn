// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { useQuery } from "@tanstack/react-query";

import { adminAccessQueryOptions } from "@/features/admin/lib/admin-queries";
import { useUserId } from "@/hooks/use-session";

export function useAdminAccess() {
  const userId = useUserId();
  return useQuery(adminAccessQueryOptions(userId));
}

export function useIsAdmin() {
  const userId = useUserId();
  return useQuery({ ...adminAccessQueryOptions(userId), select: (data) => data.isAdmin });
}
