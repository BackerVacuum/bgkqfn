// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Domain } from "@openrift/shared/types/enums";
import type { Kysely } from "kysely";

import type { Database } from "../../../db/tables.js";
import { slugTaxonomyRepo } from "./slug-taxonomy.js";

export function domainsRepo(db: Kysely<Database>) {
  return slugTaxonomyRepo(db, {
    table: "domains",
    isInUse: (slug) =>
      db
        .selectFrom("cardDomains")
        .select("cardId")
        .where("domainSlug", "=", slug as Domain)
        .limit(1)
        .executeTakeFirst(),
  });
}
