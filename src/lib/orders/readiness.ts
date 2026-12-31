import { sql } from "@/lib/db";
import { columnExists, tableExists } from "./store";

export type ReadinessLink = {
  table: string;
  ref: string;
  trade_sector: string | null;
  wa_location: string | null;
  company_name: string | null;
  intake_note: string | null;
};

const CANDIDATE_TABLES = [
  "readiness_checks",
  "readiness_check_results",
  "readiness_results",
  "diagnostic_results",
];

export async function findReadinessByEmail(email: string): Promise<ReadinessLink | null> {
  for (const table of CANDIDATE_TABLES) {
    if (!(await tableExists(table))) continue;
    if (!(await columnExists(table, "email"))) continue;
    const hasId = await columnExists(table, "id");
    const hasSector = await columnExists(table, "trade_sector");
    const hasLocation = (await columnExists(table, "wa_location")) || (await columnExists(table, "location"));
    const locationCol = (await columnExists(table, "wa_location")) ? "wa_location" : "location";
    const hasCompany = await columnExists(table, "company_name");
    const hasNote = (await columnExists(table, "intake_note")) || (await columnExists(table, "summary"));
    const noteCol = (await columnExists(table, "intake_note")) ? "intake_note" : "summary";
    const created = (await columnExists(table, "created_at")) ? "created_at" : hasId ? "id" : "email";
    const rows = await sql<Record<string, unknown>>(
      `select * from ${table} where lower(email) = $1 order by ${created} desc limit 1`,
      [email.toLowerCase()],
    );
    const row = rows[0];
    if (!row) continue;
    return {
      table,
      ref: hasId ? String(row.id) : email,
      trade_sector: hasSector ? ((row.trade_sector as string | null) ?? null) : null,
      wa_location: hasLocation ? ((row[locationCol] as string | null) ?? null) : null,
      company_name: hasCompany ? ((row.company_name as string | null) ?? null) : null,
      intake_note: hasNote ? ((row[noteCol] as string | null) ?? null) : null,
    };
  }
  return null;
}
