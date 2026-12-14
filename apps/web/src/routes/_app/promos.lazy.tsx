// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { EmptyState } from "@/components/empty-state";
import { PageHero } from "@/components/layout/page-hero";
import { m } from "@/paraglide/messages.js";

export const Route = createLazyFileRoute("/_app/promos")({
  component: PromosEmpty,
});

/**
 * Reached only when the dataset has no printings — the loader otherwise
 * redirects to /promos/$language for the default language.
 */
function PromosEmpty() {
  return (
    <>
      <PageHero title={m.promos_title()} />
      <EmptyState title={m.promos_empty()} />
    </>
  );
}
