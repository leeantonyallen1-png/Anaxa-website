import {
  ALLOWED_UPLOAD_TYPES,
  CHECKLIST_SECTIONS,
  MAX_UPLOAD_BYTES,
  type ChecklistSectionId,
} from "./constants";
import type { EvidencePack } from "./types";

function filled(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value !== "string") return false;
  return value.trim().length > 0;
}

function listFilled<T extends Record<string, unknown>>(items: T[] | undefined, keys: (keyof T)[]): boolean {
  if (!items || items.length === 0) return false;
  return items.some((item) => keys.every((key) => filled(item[key])));
}

export function sectionComplete(pack: EvidencePack, section: ChecklistSectionId): boolean {
  switch (section) {
    case "company":
      return Boolean(
        filled(pack.company?.legal_name) &&
          filled(pack.company?.abn) &&
          filled(pack.company?.address) &&
          filled(pack.company?.email),
      );
    case "services":
      return Boolean(filled(pack.services?.summary) && filled(pack.services?.geography));
    case "people":
      return listFilled(pack.people as Record<string, unknown>[] | undefined, ["name", "role"]);
    case "workforce":
      return Boolean(filled(pack.workforce?.direct) && filled(pack.workforce?.period));
    case "plant":
      return listFilled(pack.plant as Record<string, unknown>[] | undefined, ["type", "count"]);
    case "projects": {
      const projects = pack.projects ?? [];
      const complete = projects.filter(
        (project) =>
          filled(project.client_descriptor) &&
          filled(project.location) &&
          filled(project.value) &&
          filled(project.start_date) &&
          filled(project.end_date) &&
          filled(project.scope) &&
          filled(project.outcomes),
      );
      return complete.length >= 3;
    }
    case "insurances":
      return listFilled(pack.insurances as Record<string, unknown>[] | undefined, [
        "type",
        "amount",
        "expiry",
      ]);
    case "licences":
      return listFilled(pack.licences as Record<string, unknown>[] | undefined, ["name", "expiry"]);
    case "safety":
      return Boolean(filled(pack.safety?.hours_worked) && filled(pack.safety?.period));
    case "branding":
      return Boolean(filled(pack.branding?.notes) || (pack.branding?.file_ids?.length ?? 0) > 0);
    case "tenders":
      return Boolean(filled(pack.tenders?.targets) || filled(pack.tenders?.registers));
    default:
      return false;
  }
}

export function checklistProgress(pack: EvidencePack): {
  completed: number;
  total: number;
  percent: number;
  sections: { id: ChecklistSectionId; label: string; complete: boolean }[];
} {
  const sections = CHECKLIST_SECTIONS.map((section) => ({
    id: section.id,
    label: section.label,
    complete: sectionComplete(pack, section.id),
  }));
  const completed = sections.filter((section) => section.complete).length;
  const total = sections.length;
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
    sections,
  };
}

export function missingChecklistLabels(pack: EvidencePack): string[] {
  return checklistProgress(pack)
    .sections.filter((section) => !section.complete)
    .map((section) => section.label);
}

export function collectEvidenceText(pack: EvidencePack): string {
  return JSON.stringify(pack).toLowerCase();
}

export function parseMoney(raw: string | undefined): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function extensionOf(filename: string): string {
  const match = filename.toLowerCase().match(/\.[a-z0-9]+$/);
  return match?.[0] ?? "";
}

export function validateUpload(file: {
  name: string;
  type: string;
  size: number;
  bytes: Buffer;
}): { ok: true; contentType: string } | { ok: false; error: string } {
  if (file.size <= 0) return { ok: false, error: "The file is empty." };
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "Please upload a file of 10 MB or smaller." };
  }
  const ext = extensionOf(file.name);
  const declared = file.type.trim().toLowerCase();
  const allowedExts = Object.values(ALLOWED_UPLOAD_TYPES).flat();
  if (!allowedExts.includes(ext)) {
    return { ok: false, error: "Please upload a PDF, JPG, PNG or DOCX file." };
  }

  const header = file.bytes.subarray(0, 8);
  const isPdf = header.subarray(0, 4).toString("utf8") === "%PDF";
  const isJpeg = header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  const isPng =
    header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47;
  const isZip = header[0] === 0x50 && header[1] === 0x4b;

  if (ext === ".pdf" && isPdf) return { ok: true, contentType: "application/pdf" };
  if ((ext === ".jpg" || ext === ".jpeg") && isJpeg) return { ok: true, contentType: "image/jpeg" };
  if (ext === ".png" && isPng) return { ok: true, contentType: "image/png" };
  if (ext === ".docx" && isZip) {
    return {
      ok: true,
      contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };
  }
  if (declared && ALLOWED_UPLOAD_TYPES[declared] && !ALLOWED_UPLOAD_TYPES[declared].includes(ext)) {
    return { ok: false, error: "The file type does not match the file name." };
  }
  return { ok: false, error: "The file contents do not match a PDF, JPG, PNG or DOCX." };
}

export function safeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() ?? "upload";
  return base.replace(/[^\w.\- ()]/g, "_").slice(0, 180) || "upload";
}

export function emptyEvidence(): EvidencePack {
  return {
    company: {},
    services: {},
    people: [{ name: "", role: "", years: "", tickets: "" }],
    workforce: {},
    plant: [{ type: "", count: "", notes: "" }],
    projects: [
      emptyProject(),
      emptyProject(),
      emptyProject(),
    ],
    insurances: [{ type: "", amount: "", expiry: "", certificate_amount: "", certificate_expiry: "" }],
    licences: [{ name: "", number: "", expiry: "" }],
    safety: {},
    branding: { file_ids: [] },
    tenders: {},
  };
}

export function emptyProject() {
  return {
    client_descriptor: "",
    location: "",
    value: "",
    start_date: "",
    end_date: "",
    scope: "",
    outcomes: "",
    referee_consent: false,
    referee_name: "",
  };
}

export function mergeEvidence(current: EvidencePack, incoming: EvidencePack): EvidencePack {
  return {
    ...emptyEvidence(),
    ...current,
    ...incoming,
    company: { ...current.company, ...incoming.company },
    services: { ...current.services, ...incoming.services },
    workforce: { ...current.workforce, ...incoming.workforce },
    safety: { ...current.safety, ...incoming.safety },
    branding: { ...current.branding, ...incoming.branding },
    tenders: { ...current.tenders, ...incoming.tenders },
    people: incoming.people ?? current.people,
    plant: incoming.plant ?? current.plant,
    projects: incoming.projects ?? current.projects,
    insurances: incoming.insurances ?? current.insurances,
    licences: incoming.licences ?? current.licences,
  };
}
