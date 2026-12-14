// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Kysely } from "kysely";
import { sql } from "kysely";

export async function up(db: Kysely<unknown>): Promise<void> {
  await sql`ALTER TABLE face_images ADD COLUMN reviewed_at timestamptz`.execute(db);
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await sql`ALTER TABLE face_images DROP COLUMN reviewed_at`.execute(db);
}
