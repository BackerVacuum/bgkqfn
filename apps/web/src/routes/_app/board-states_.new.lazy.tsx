// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { NewBoardStatePage } from "@/features/board-states/components/board-state-editor-page";

export const Route = createLazyFileRoute("/_app/board-states_/new")({
  component: NewBoardStatePage,
});
