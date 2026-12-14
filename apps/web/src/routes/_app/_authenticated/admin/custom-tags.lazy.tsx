// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { CustomTagsPage } from "@/features/admin/components/custom-tags-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/custom-tags")({
  component: CustomTagsPage,
});
