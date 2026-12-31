import type { PricingTier } from "./types";

export function piConfirmed(): boolean {
  return process.env.ANAXA_PI_CONFIRMED === "true";
}

export function stripeProfileConfirmed(): boolean {
  return process.env.ANAXA_STRIPE_PROFILE_CONFIRMED === "true";
}

export function paymentLinksEnabled(): boolean {
  return piConfirmed() && stripeProfileConfirmed();
}

function envLink(name: string): string | null {
  const value = process.env[name]?.trim() ?? "";
  return value || null;
}

export function depositLinkFor(tier: PricingTier | null): string | null {
  if (tier === "founding") return envLink("ANAXA_FOUNDING_DEPOSIT_LINK");
  if (tier === "standard") return envLink("ANAXA_STANDARD_DEPOSIT_LINK");
  return null;
}

export function balanceLinkFor(tier: PricingTier | null): string | null {
  if (tier === "founding") return envLink("ANAXA_FOUNDING_BALANCE_LINK");
  if (tier === "standard") return envLink("ANAXA_STANDARD_BALANCE_LINK");
  return null;
}

export function unresolvedLaunchControls(): string[] {
  const unresolved: string[] = [];
  if (!piConfirmed()) unresolved.push("PI not confirmed: payment links disabled");
  if (!stripeProfileConfirmed()) unresolved.push("Stripe profile not confirmed: payment links disabled");
  if (!envLink("ANAXA_FOUNDING_DEPOSIT_LINK")) unresolved.push("Founding deposit link is not configured");
  if (!envLink("ANAXA_FOUNDING_BALANCE_LINK")) unresolved.push("Founding balance link is not configured");
  if (!envLink("ANAXA_STANDARD_DEPOSIT_LINK")) unresolved.push("Standard deposit link is not configured");
  if (!envLink("ANAXA_STANDARD_BALANCE_LINK")) unresolved.push("Standard balance link is not configured");
  return unresolved;
}
