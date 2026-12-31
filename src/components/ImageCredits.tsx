import { parseImageRegister } from "@/lib/image-register";

function firstUrl(text: string, pattern: RegExp): string | null {
  const match = text.match(pattern);
  return match ? match[0].replace(/[.,;]+$/, "") : null;
}

function creditLine(provenance: string, generated: boolean): { text: string; links: { href: string; label: string }[] } {
  if (generated) {
    return {
      text: "AI-generated illustration.",
      links: [],
    };
  }
  const author =
    provenance.match(/author ([^,]+)/i)?.[1]?.trim() ||
    provenance.match(/photographer ([^,]+)/i)?.[1]?.trim() ||
    "Licensed stock";
  const licence =
    provenance.match(/CC BY-SA \d\.\d/)?.[0] ||
    (/Pexels License/i.test(provenance) ? "Pexels License" : "licence recorded in the image register");
  const source =
    firstUrl(provenance, /https:\/\/commons\.wikimedia\.org\/wiki\/File:[^\s]+/) ||
    firstUrl(provenance, /https:\/\/www\.pexels\.com\/photo\/[^\s]+/);
  const licenceUrl =
    firstUrl(provenance, /https:\/\/creativecommons\.org\/licenses\/[^\s]+/) ||
    firstUrl(provenance, /https:\/\/www\.pexels\.com\/license\/?/);
  const links = [];
  if (source) links.push({ href: source, label: "source" });
  if (licenceUrl) links.push({ href: licenceUrl, label: licence });
  return {
    text: `${author}. ${licence}.`,
    links,
  };
}

export function ImageCredits({
  register,
  label,
  nested = false,
}: {
  register: string;
  label?: string;
  nested?: boolean;
}) {
  const entries = parseImageRegister(register);
  if (entries.length === 0) return null;
  const list = (
      <ul>
        {entries.map((entry) => {
          const credit = creditLine(entry.provenance, entry.generated);
          return (
            <li key={`${entry.page}-${entry.file}`}>
              {entry.subject}. {credit.text}{" "}
              {credit.links.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? " · " : ""}
                  <a href={link.href} rel="noreferrer">
                    {link.label}
                  </a>
                </span>
              ))}
            </li>
          );
        })}
      </ul>
  );
  if (nested) {
    return (
      <div className="image-credits-group">
        {label ? <p>{label}</p> : null}
        {list}
      </div>
    );
  }
  return (
    <details className="image-credits">
      <summary>Image credits</summary>
      {list}
    </details>
  );
}
