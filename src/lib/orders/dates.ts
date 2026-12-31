const AWST = "Australia/Perth";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function nowAwstParts(date = new Date()): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: AWST,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    year: Number(lookup.year),
    month: Number(lookup.month),
    day: Number(lookup.day),
  };
}

export function formatAwstDate(value: string | Date | null | undefined): string {
  if (!value) return "";
  const date = value instanceof Date ? value : parseFlexibleDate(String(value));
  if (!date) return String(value);
  const { year, month, day } = nowAwstParts(date);
  return `${String(day).padStart(2, "0")} ${MONTHS[month - 1]} ${year}`;
}

export function formatAwstDateTime(value: string | Date | null | undefined): string {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  const time = new Intl.DateTimeFormat("en-AU", {
    timeZone: AWST,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  return `${formatAwstDate(date)} ${time} AWST`;
}

export function parseFlexibleDate(raw: string): Date | null {
  const text = raw.trim();
  if (!text) return null;
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    const date = new Date(`${iso[1]}-${iso[2]}-${iso[3]}T00:00:00+08:00`);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  const dmy = text.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (dmy) {
    const date = new Date(
      `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}T00:00:00+08:00`,
    );
    return Number.isNaN(date.getTime()) ? null : date;
  }
  const named = text.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/);
  if (named) {
    const month = MONTHS.findIndex((item) => item.toLowerCase() === named[2].slice(0, 3).toLowerCase());
    if (month >= 0) {
      const date = new Date(
        `${named[3]}-${String(month + 1).padStart(2, "0")}-${named[1].padStart(2, "0")}T00:00:00+08:00`,
      );
      return Number.isNaN(date.getTime()) ? null : date;
    }
  }
  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function startOfAwstDay(date = new Date()): Date {
  const { year, month, day } = nowAwstParts(date);
  return new Date(
    `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}T00:00:00+08:00`,
  );
}

export function addCalendarMonths(date: Date, months: number): Date {
  const { year, month, day } = nowAwstParts(date);
  const next = new Date(Date.UTC(year, month - 1 + months, day));
  return new Date(
    `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(next.getUTCDate()).padStart(2, "0")}T00:00:00+08:00`,
  );
}

export function addCalendarDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
}

export function isWeekendAwst(date: Date): boolean {
  const weekday = new Intl.DateTimeFormat("en-AU", { timeZone: AWST, weekday: "short" }).format(date);
  return weekday === "Sat" || weekday === "Sun";
}

export function businessDaysBetween(startIso: string, endIso: string): number {
  const start = startOfAwstDay(new Date(startIso));
  const end = startOfAwstDay(new Date(endIso));
  if (end.getTime() < start.getTime()) return 0;
  let count = 0;
  const cursor = new Date(start);
  while (cursor.getTime() < end.getTime()) {
    cursor.setTime(cursor.getTime() + 24 * 60 * 60 * 1000);
    if (!isWeekendAwst(cursor)) count += 1;
  }
  return count;
}

export function toIsoDate(date: Date): string {
  const { year, month, day } = nowAwstParts(date);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
