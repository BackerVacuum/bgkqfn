// free signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/contribute_/$cardSlug")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/contribute/card/$cardSlug",
      params: { cardSlug: params.cardSlug },
      replace: true,
      statusCode: 301,
    });
  },
});
