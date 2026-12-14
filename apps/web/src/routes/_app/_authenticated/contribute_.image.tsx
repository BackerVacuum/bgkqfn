// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/_authenticated/contribute_/image")({
  beforeLoad: () => {
    throw redirect({ to: "/contribute", replace: true, statusCode: 301 });
  },
});
