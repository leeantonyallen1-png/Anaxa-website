export type ImageRegisterEntry = {
  page: string;
  file: string;
  subject: string;
  provenance: string;
  generated: boolean;
};

function cells(line: string): string[] {
  return line
    .split("|")
    .map((cell) => cell.trim())
    .filter(Boolean);
}

export function parseImageRegister(markdown: string): ImageRegisterEntry[] {
  const entries: ImageRegisterEntry[] = [];
  for (const line of markdown.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) continue;
    const parts = cells(trimmed);
    if (parts.length < 4) continue;
    if (/^page$/i.test(parts[0]) || /^:?-{3,}/.test(parts[0])) continue;
    const provenance = parts[3].replace(/`/g, "");
    entries.push({
      page: parts[0],
      file: parts[1].replace(/`/g, ""),
      subject: parts[2],
      provenance,
      generated: /AI-generated/i.test(provenance),
    });
  }
  return entries;
}
