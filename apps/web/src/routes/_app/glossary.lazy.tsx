// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { GlossaryPage } from "@/features/rules/components/glossary-page";

export const Route = createLazyFileRoute("/_app/glossary")({
  component: GlossaryPage,
});
