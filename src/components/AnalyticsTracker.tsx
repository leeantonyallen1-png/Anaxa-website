"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { captureSessionUtms, trackEvent, type PageEventType } from "@/lib/analytics-client";

const ALLOWED_EVENTS = new Set<string>([
  "page_view",
  "cta_start_statement",
  "cta_free_scope_check",
  "cta_stripe_deposit",
  "cta_stripe_full",
  "cta_live_demo",
  "cta_pdf_download",
  "cta_copy_prequal",
  "assessment_submitted",
  "diagnostic_started",
  "diagnostic_completed",
]);

function AnalyticsTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPageView = useRef("");

  useEffect(() => {
    const search = searchParams.toString();
    captureSessionUtms(search);
    const key = `${pathname}?${search}`;
    if (lastPageView.current === key) return;
    lastPageView.current = key;
    trackEvent("page_view", { includeReferrer: true, search });
  }, [pathname, searchParams]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const tracked = target.closest("[data-track-event]");
      if (!(tracked instanceof HTMLElement)) return;
      const eventType = tracked.dataset.trackEvent;
      if (!eventType || !ALLOWED_EVENTS.has(eventType) || eventType === "page_view") return;
      const label =
        tracked.dataset.trackLabel ||
        tracked.getAttribute("aria-label") ||
        tracked.textContent ||
        undefined;
      trackEvent(eventType as PageEventType, { cta_label: label });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

export function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <AnalyticsTrackerInner />
    </Suspense>
  );
}
