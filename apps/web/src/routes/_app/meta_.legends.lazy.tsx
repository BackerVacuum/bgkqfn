// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { MetaLegendsPage } from "@/features/meta/components/meta-legends-page";

export const Route = createLazyFileRoute("/_app/meta_/legends")({
  component: MetaLegendsPage,
});
