// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { UnsubscribePage } from "@/features/account/components/unsubscribe-page";

export const Route = createLazyFileRoute("/unsubscribe")({
  component: UnsubscribePage,
});
