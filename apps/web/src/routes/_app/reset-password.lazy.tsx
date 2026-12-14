// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { ResetPasswordPage } from "@/features/account/components/reset-password-page";

export const Route = createLazyFileRoute("/_app/reset-password")({
  component: ResetPasswordPage,
});
