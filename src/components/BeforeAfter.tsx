"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const BEFORE_ALT =
  "Before: patched Word cover of the fictional Redbank Civil capability statement, with Hotmail contact details and no ABN on the page.";
const AFTER_ALT =
  "After: editorial Redbank Civil capability statement cover with WA earthworks photography, work, geography, credentials and an estimating desk.";

export function BeforeAfter() {
  const [position, setPosition] = useState(52);
  const [mobileView, setMobileView] = useState<"before" | "after">("after");
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, next)));
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (!dragging.current) return;
      event.preventDefault();
      updateFromClientX(event.clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [updateFromClientX]);

  return (
    <div className="compare-block">
      <div className="desktop-compare">
        <div
          ref={frameRef}
          className="compare-frame"
          onPointerDown={(event) => {
            event.preventDefault();
            dragging.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            updateFromClientX(event.clientX);
          }}
        >
          <Image
            src="/after-1.png"
            alt={AFTER_ALT}
            fill
            sizes="(min-width: 900px) 520px, 100vw"
            priority
            draggable={false}
          />
          <div className="compare-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <Image
              src="/before-1.png"
              alt={BEFORE_ALT}
              fill
              sizes="(min-width: 900px) 520px, 100vw"
              priority
              draggable={false}
            />
          </div>
          <div className="compare-handle" style={{ left: `${position}%` }}>
            <span className="compare-knob" aria-hidden="true">
              ↔
            </span>
          </div>
          <span className="compare-tag compare-tag-before">Before</span>
          <span className="compare-tag compare-tag-after">After</span>
          <label className="sr-only" htmlFor="compare-slider">
            Drag to compare the Before and After capability statement covers
          </label>
          <input
            id="compare-slider"
            className="compare-range"
            type="range"
            min={4}
            max={96}
            value={Math.round(position)}
            onChange={(event) => setPosition(Number(event.target.value))}
          />
        </div>
        <p className="compare-hint">Drag the handle to compare the same Page 1, built from the same 2026 evidence pack.</p>
      </div>

      <div className="mobile-compare">
        <div className="view-toggle" role="tablist" aria-label="Before or After cover">
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "before"}
            className={mobileView === "before" ? "is-active" : ""}
            onClick={() => setMobileView("before")}
          >
            Before
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "after"}
            className={mobileView === "after" ? "is-active" : ""}
            onClick={() => setMobileView("after")}
          >
            After
          </button>
        </div>
        <figure className="mobile-page">
          <Image
            src={mobileView === "before" ? "/before-1.png" : "/after-1.png"}
            alt={mobileView === "before" ? BEFORE_ALT : AFTER_ALT}
            width={1242}
            height={1756}
            sizes="100vw"
            priority
          />
          <figcaption>
            {mobileView === "before"
              ? "Before · same 2026 business · Hotmail, fax, no ABN on the cover"
              : "After · same 2026 evidence · work, WA scope, tender desk and verified credentials"}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
