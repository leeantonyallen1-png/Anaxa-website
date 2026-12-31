"use client";

import { useEffect } from "react";

const LEGACY_HASHES = new Set(["#assessment", "#scope-check"]);

export function LegacyAssessmentRedirect() {
  useEffect(() => {
    if (!LEGACY_HASHES.has(window.location.hash)) return;
    const next = `/readiness-check${window.location.search}`;
    window.location.replace(next);
  }, []);

  return null;
}
