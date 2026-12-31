export function splitPagePngs(pagePngs: string[]) {
  const before = pagePngs.filter((src) => /before/i.test(src.split("/").pop() ?? src));
  const after = pagePngs.filter((src) => /after/i.test(src.split("/").pop() ?? src));
  return {
    before: before.length > 0 ? before : pagePngs,
    after: after.length > 0 ? after : pagePngs,
  };
}
