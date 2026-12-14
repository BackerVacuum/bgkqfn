// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { BoardDocument } from "@openrift/shared/board-state";
import type { Generated } from "kysely";

import type { CreatedAt, UpdatedAt } from "./columns.js";

export interface BoardStatesTable {
  id: Generated<string>;
  userId: string;
  title: string;
  coreRulesVersion: string | null;
  tournamentRulesVersion: string | null;
  document: BoardDocument;
  isPublic: Generated<boolean>;
  shareToken: string | null;
  isFeatured: Generated<boolean>;
  createdAt: CreatedAt;
  updatedAt: UpdatedAt;
}
