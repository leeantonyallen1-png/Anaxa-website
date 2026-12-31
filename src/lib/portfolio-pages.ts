function pageNumber(src: string): number {
  const base = src.split("/").pop() ?? src;
  const match = base.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

export function splitPagePngs(pagePngs: string[]) {
  const before = pagePngs
    .filter((src) => /before/i.test(src.split("/").pop() ?? src))
    .sort((a, b) => pageNumber(a) - pageNumber(b));
  const after = pagePngs
    .filter((src) => /after/i.test(src.split("/").pop() ?? src))
    .sort((a, b) => pageNumber(a) - pageNumber(b));
  return {
    before: before.length > 0 ? before : pagePngs,
    after: after.length > 0 ? after : pagePngs,
  };
}
