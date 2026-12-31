import { parseImageRegister } from "@/lib/image-register";

function firstUrl(text: string, pattern: RegExp): string | null {
  const match = text.match(pattern);
  return match ? match[0].replace(/[.,;]+$/, "") : null;
}

function creditLine(provenance: string, generated: boolean): { text: string; links: { href: string; label: string }[] } {
  if (generated) {
    return {
      text: "AI-generated illustration created for this fictional demonstration.",
      links: [],
    };
  }
  const author =
    provenance.match(/author ([^,]+)/i)?.[1]?.trim() ||
    provenance.match(/photographer ([^,]+)/i)?.[1]?.trim() ||
    "Licensed stock";
  const licence =
    provenance.match(/CC BY-SA \d\.\d/)?.[0] ||
    ( /Pexels License/i.test(provenance) ? "Pexels License" : "licence recorded in the image register");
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
    text: `Licensed stock. ${author}. ${licence}.`,
    links,
  };
}

export function ImageCredits({ register }: { register: string }) {
  const entries = parseImageRegister(register);
  if (entries.length === 0) return null;
  return (
    <section className="image-credits">
      <h2>Image credits</h2>
      <ul>
        {entries.map((entry) => {
          const credit = creditLine(entry.provenance, entry.generated);
          return (
            <li key={`${entry.page}-${entry.file}`}>
              Page {entry.page}: {entry.file.replace(/`/g, "")}. {credit.text}{" "}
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
    </section>
  );
}
