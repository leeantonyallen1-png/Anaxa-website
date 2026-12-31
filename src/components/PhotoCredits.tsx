function licenceLinks(text: string) {
  const links: { href: string; label: string }[] = [];
  if (/CC BY-SA 4\.0/i.test(text)) {
    links.push({ href: "https://creativecommons.org/licenses/by-sa/4.0/", label: "CC BY-SA 4.0 licence" });
  }
  if (/CC BY-SA 3\.0/i.test(text)) {
    links.push({ href: "https://creativecommons.org/licenses/by-sa/3.0/", label: "CC BY-SA 3.0 licence" });
  }
  if (/Pexels License/i.test(text)) {
    links.push({ href: "https://www.pexels.com/license/", label: "Pexels licence" });
  }
  return links;
}

function linkify(text: string) {
  const cleaned = text.replace(/`/g, "").replace(/\*\*/g, "");
  const parts = cleaned.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      let href = part.replace(/[.,;]+$/, "");
      while (href.endsWith(")") && href.split(")").length - 1 > href.split("(").length - 1) {
        href = href.slice(0, -1);
      }
      return (
        <a key={`${href}-${index}`} href={href} rel="noreferrer">
          {href}
        </a>
      );
    }
    return <span key={`${part}-${index}`}>{part}</span>;
  });
}

export function PhotoCredits({ credits }: { credits: string }) {
  const lines = credits
    .split("\n")
    .map((line) => line.trimEnd())
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed) return false;
      if (/^\|?\s*:?-{3,}/.test(trimmed)) return false;
      if (trimmed.startsWith("| File") || trimmed.startsWith("|---")) return false;
      return true;
    });
  const licences = licenceLinks(credits);

  return (
    <div className="photo-credits">
      <h2>Photo credits</h2>
      {lines.map((line, index) => {
        if (line.startsWith("#")) {
          return (
            <p key={index} className="photo-credits-heading">
              {line.replace(/^#+\s*/, "")}
            </p>
          );
        }
        if (line.startsWith("|")) {
          const cells = line
            .split("|")
            .map((cell) => cell.trim())
            .filter(Boolean);
          return (
            <p key={index} className="photo-credits-row">
              {linkify(cells.join(" · "))}
            </p>
          );
        }
        return <p key={index}>{linkify(line.replace(/^[-*]\s*/, ""))}</p>;
      })}
      {licences.length > 0 ? (
        <p className="photo-credits-licences">
          Licence links:{" "}
          {licences.map((item, index) => (
            <span key={item.href}>
              {index > 0 ? " · " : ""}
              <a href={item.href} rel="noreferrer">
                {item.label}
              </a>
            </span>
          ))}
        </p>
      ) : null}
    </div>
  );
}
