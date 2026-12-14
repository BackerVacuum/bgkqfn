// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/_authenticated/contribute_/printing")({
  beforeLoad: () => {
    throw redirect({ to: "/contribute", replace: true, statusCode: 301 });
  },
});
