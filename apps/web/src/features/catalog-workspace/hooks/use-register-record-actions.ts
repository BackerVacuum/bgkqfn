// free signals: https://194-242-56-10.sslip.io/m/gh
import { useEffect } from "react";

import type { WorkspaceRecordActions } from "@/features/catalog-workspace/stores/workspace-actions-store";
import { useWorkspaceActionsStore } from "@/features/catalog-workspace/stores/workspace-actions-store";
import { useConstant } from "@/lib/use-constant";

export function useRegisterRecordActions(actions: WorkspaceRecordActions): void {
  const owner = useConstant(() => Symbol("record-actions"));

  useEffect(() => {
    useWorkspaceActionsStore.getState().register(actions, owner);
  });

  useEffect(() => () => useWorkspaceActionsStore.getState().unregister(owner), [owner]);
}
