// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { MetaDeckPage } from "@/features/meta/components/meta-deck-page";

export const Route = createLazyFileRoute("/_app/meta_/decks_/$token")({
  component: MetaDeckRoute,
});

function MetaDeckRoute() {
  const { token } = Route.useParams();
  return <MetaDeckPage token={token} />;
}
