// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { AuditLogPage } from "@/features/admin/components/audit-log-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/audit")({
  component: AuditLogPage,
});
