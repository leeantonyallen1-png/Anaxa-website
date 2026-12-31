"use client";

import { useMemo, useState } from "react";
import { pageViewSrc, phonePageSrc, splitPagePngs } from "@/lib/portfolio-pages";
import type { PortfolioContent } from "@/lib/portfolios";

export function AfterPageViewer({ portfolio }: { portfolio: PortfolioContent }) {
  const pages = useMemo(() => splitPagePngs(portfolio.files.pagePngs), [portfolio.files.pagePngs]);
  const [index, setIndex] = useState(0);
  const afterSrc = pages.after[index] ?? pages.after[0];
  const desktopSrc = afterSrc ? pageViewSrc(afterSrc) : "";
  const mobileSrc = afterSrc ? phonePageSrc(afterSrc, portfolio.files.phonePagePngs, index) : "";

  if (!afterSrc) return null;

  return (
    <div className="after-viewer">
      <p className="after-viewer-caption">
        After document · page {index + 1} of {pages.after.length}
      </p>
      <div className="after-viewer-frame">
        <picture>
          <source media="(max-width: 759px)" srcSet={mobileSrc} type="image/webp" />
          <img
            src={desktopSrc}
            alt={`${portfolio.companyName} after capability statement page ${index + 1}`}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        </picture>
      </div>
      <div className="portfolio-page-nav">
        <button type="button" className="btn btn-dark" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>
          Previous after page
        </button>
        <button
          type="button"
          className="btn btn-dark"
          disabled={index >= pages.after.length - 1}
          onClick={() => setIndex((value) => value + 1)}
        >
          Next after page
        </button>
      </div>
    </div>
  );
}
