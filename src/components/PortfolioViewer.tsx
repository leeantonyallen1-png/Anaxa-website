"use client";

import { useMemo, useState } from "react";
import { pageViewSrc, phonePageSrc, splitPagePngs } from "@/lib/portfolio-pages";
import type { PortfolioContent } from "@/lib/portfolios";

export function PortfolioViewer({ portfolio }: { portfolio: PortfolioContent }) {
  const pages = useMemo(() => splitPagePngs(portfolio.files.pagePngs), [portfolio.files.pagePngs]);
  const [mode, setMode] = useState<"split" | "before" | "after">("split");
  const [beforeIndex, setBeforeIndex] = useState(0);
  const [afterIndex, setAfterIndex] = useState(0);
  const [zoom, setZoom] = useState(1);

  const beforeSrc = pages.before[beforeIndex] ?? pages.before[0];
  const afterSrc = pages.after[afterIndex] ?? pages.after[0];
  const beforeView = beforeSrc ? pageViewSrc(beforeSrc) : "";
  const afterView = afterSrc ? pageViewSrc(afterSrc) : "";
  const afterPhone = afterSrc ? phonePageSrc(afterSrc, portfolio.files.phonePagePngs, afterIndex) : "";

  return (
    <div className="portfolio-viewer">
      <div className="view-toggle portfolio-mode" role="tablist" aria-label="Before, after, or side by side">
        <button type="button" className={mode === "split" ? "is-active" : ""} onClick={() => setMode("split")}>
          Side by side
        </button>
        <button type="button" className={mode === "before" ? "is-active" : ""} onClick={() => setMode("before")}>
          Before
        </button>
        <button type="button" className={mode === "after" ? "is-active" : ""} onClick={() => setMode("after")}>
          After
        </button>
      </div>

      <div className="portfolio-zoom">
        <button type="button" className="btn btn-ghost" onClick={() => setZoom((value) => Math.max(1, Number((value - 0.25).toFixed(2))))}>
          Zoom out
        </button>
        <span>{Math.round(zoom * 100)}%</span>
        <button type="button" className="btn btn-ghost" onClick={() => setZoom((value) => Math.min(2.5, Number((value + 0.25).toFixed(2))))}>
          Zoom in
        </button>
      </div>

      <div className={`portfolio-pages mode-${mode}`}>
        {mode !== "after" ? (
          <figure className="portfolio-page">
            <figcaption>
              Before · page {beforeIndex + 1} of {pages.before.length}
            </figcaption>
            <div className="portfolio-page-scroll">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforeView}
                alt={`${portfolio.companyName} before page ${beforeIndex + 1}`}
                loading="lazy"
                decoding="async"
                style={{ width: `${zoom * 100}%` }}
              />
            </div>
            <div className="portfolio-page-nav">
              <button type="button" className="btn btn-dark" disabled={beforeIndex === 0} onClick={() => setBeforeIndex((value) => value - 1)}>
                Previous before page
              </button>
              <button
                type="button"
                className="btn btn-dark"
                disabled={beforeIndex >= pages.before.length - 1}
                onClick={() => setBeforeIndex((value) => value + 1)}
              >
                Next before page
              </button>
            </div>
          </figure>
        ) : null}
        {mode !== "before" ? (
          <figure className="portfolio-page">
            <figcaption>
              After · page {afterIndex + 1} of {pages.after.length}
            </figcaption>
            <div className="portfolio-page-scroll">
              <picture>
                <source media="(max-width: 759px)" srcSet={afterPhone} type="image/webp" />
                <img
                  src={afterView}
                  alt={`${portfolio.companyName} after page ${afterIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                  style={{ width: `${zoom * 100}%` }}
                />
              </picture>
            </div>
            <div className="portfolio-page-nav">
              <button type="button" className="btn btn-dark" disabled={afterIndex === 0} onClick={() => setAfterIndex((value) => value - 1)}>
                Previous after page
              </button>
              <button
                type="button"
                className="btn btn-dark"
                disabled={afterIndex >= pages.after.length - 1}
                onClick={() => setAfterIndex((value) => value + 1)}
              >
                Next after page
              </button>
            </div>
          </figure>
        ) : null}
      </div>

      <div className="download-row">
        <a className="btn btn-dark" href={portfolio.files.beforePdf} download data-track-event="cta_pdf_download" data-track-label="Download before PDF">
          Download before PDF
        </a>
        <a className="btn btn-ochre" href={portfolio.files.afterPdf} download data-track-event="cta_pdf_download" data-track-label="Download after PDF">
          Download after PDF
        </a>
        <a className="btn btn-dark" href={portfolio.files.masterZip} download>
          Download master pack
        </a>
      </div>
    </div>
  );
}
