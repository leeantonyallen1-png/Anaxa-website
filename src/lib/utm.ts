const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const UTM_STORAGE_KEY = "anaxa_utm";

export function readStoredUtms(): URLSearchParams {
  const params = new URLSearchParams();
  if (typeof window === "undefined") return params;

  const current = new URLSearchParams(window.location.search);
  let hasCurrent = false;
  for (const key of UTM_KEYS) {
    const value = current.get(key);
    if (value) {
      params.set(key, value);
      hasCurrent = true;
    }
  }
  if (hasCurrent) return params;

  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!stored) return params;
    const parsed = JSON.parse(stored) as Record<string, string>;
    for (const key of UTM_KEYS) {
      if (parsed[key]) params.set(key, parsed[key]);
    }
  } catch {
    return params;
  }
  return params;
}

export function withPreservedQuery(href: string): string {
  if (typeof window === "undefined") return href;
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const [pathname, existing] = withoutHash.split("?");
  const merged = new URLSearchParams(existing ?? "");
  const utm = readStoredUtms();
  utm.forEach((value, key) => {
    if (!merged.has(key)) merged.set(key, value);
  });
  const query = merged.toString();
  return `${pathname}${query ? `?${query}` : ""}${hash}`;
}
