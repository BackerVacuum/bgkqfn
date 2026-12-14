// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from "@tanstack/react-router";

import { validatePostComposerSearch } from "@/features/admin/lib/printing-post-search";

export const Route = createFileRoute("/_app/_authenticated/admin/printing-desk_/post")({
  validateSearch: validatePostComposerSearch,
  beforeLoad: ({ search }) => {
    throw redirect({
      to: "/admin/workspace/printings/post",
      search,
      replace: true,
      statusCode: 301,
    });
  },
});
