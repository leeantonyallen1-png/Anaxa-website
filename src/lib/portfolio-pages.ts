function pageNumber(src: string): number {
  const base = src.split("/").pop() ?? src;
  const match = base.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

function pageName(src: string): string {
  return src.split("/").pop() ?? src;
}

export function splitPagePngs(pagePngs: string[]) {
  const before = pagePngs
    .filter((src) => /^before/i.test(pageName(src)))
    .sort((a, b) => pageNumber(a) - pageNumber(b));
  const after = pagePngs
    .filter((src) => /^after-\d+/i.test(pageName(src)))
    .sort((a, b) => pageNumber(a) - pageNumber(b));
  return {
    before: before.length > 0 ? before : pagePngs,
    after: after.length > 0 ? after : pagePngs,
  };
}

export function pageThumbSrc(src: string): string {
  const name = pageName(src).replace(/\.png$/i, ".webp");
  return src.replace(/\/pages\/[^/]+$/, `/pages/thumbs/${name}`);
}

export function pageViewSrc(src: string): string {
  const name = pageName(src).replace(/\.png$/i, ".webp");
  return src.replace(/\/pages\/[^/]+$/, `/pages/views/${name}`);
}

export function phonePageSrc(afterSrc: string, phonePages: string[] | undefined, index: number): string {
  const phone = phonePages?.[index];
  if (phone) return pageViewSrc(phone);
  return pageViewSrc(afterSrc);
}
