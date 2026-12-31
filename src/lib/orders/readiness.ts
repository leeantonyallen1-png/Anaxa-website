import { sql } from "@/lib/db";
import { columnExists, tableExists } from "./store";

export type ReadinessLink = {
  table: string;
  ref: string;
  trade_sector: string | null;
  wa_location: string | null;
  company_name: string | null;
  intake_note: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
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
    const hasSector = (await columnExists(table, "trade_sector")) || (await columnExists(table, "sector"));
    const sectorCol = (await columnExists(table, "trade_sector")) ? "trade_sector" : "sector";
    const hasLocation = (await columnExists(table, "wa_location")) || (await columnExists(table, "location"));
    const locationCol = (await columnExists(table, "wa_location")) ? "wa_location" : "location";
    const hasCompany = await columnExists(table, "company_name");
    const hasNote =
      (await columnExists(table, "intake_note")) ||
      (await columnExists(table, "summary")) ||
      (await columnExists(table, "answers"));
    const noteCol = (await columnExists(table, "intake_note"))
      ? "intake_note"
      : (await columnExists(table, "summary"))
        ? "summary"
        : "answers";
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
      trade_sector: hasSector ? ((row[sectorCol] as string | null) ?? null) : null,
      wa_location: hasLocation ? ((row[locationCol] as string | null) ?? null) : null,
      company_name: hasCompany ? ((row.company_name as string | null) ?? null) : null,
      intake_note: hasNote
        ? typeof row[noteCol] === "string"
          ? (row[noteCol] as string)
          : row[noteCol]
            ? JSON.stringify(row[noteCol])
            : null
        : null,
      utm_source: (row.utm_source as string | null) ?? null,
      utm_medium: (row.utm_medium as string | null) ?? null,
      utm_campaign: (row.utm_campaign as string | null) ?? null,
      utm_content: (row.utm_content as string | null) ?? null,
    };
  }
  return null;
}

export async function findReadinessById(id: string): Promise<ReadinessLink | null> {
  if (!(await tableExists("readiness_checks"))) return null;
  const rows = await sql<Record<string, unknown>>(
    "select * from readiness_checks where id::text = $1 limit 1",
    [id],
  );
  const row = rows[0];
  if (!row) return null;
  return {
    table: "readiness_checks",
    ref: String(row.id),
    trade_sector: (row.sector as string | null) ?? null,
    wa_location: null,
    company_name: null,
    intake_note: row.answers ? JSON.stringify(row.answers) : null,
    utm_source: (row.utm_source as string | null) ?? null,
    utm_medium: (row.utm_medium as string | null) ?? null,
    utm_campaign: (row.utm_campaign as string | null) ?? null,
    utm_content: (row.utm_content as string | null) ?? null,
  };
}
