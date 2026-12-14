// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { DeckImportPage } from "@/features/decks/components/deck-import-page";

export const Route = createLazyFileRoute("/_app/decks/import")({
  component: DeckImportPage,
});
