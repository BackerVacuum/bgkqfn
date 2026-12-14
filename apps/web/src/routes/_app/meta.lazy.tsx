// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { MetaFrontPage } from "@/features/meta/components/meta-front-page";

export const Route = createLazyFileRoute("/_app/meta")({
  component: MetaFrontPage,
});
