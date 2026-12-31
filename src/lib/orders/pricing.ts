import { COMPANY } from "@/lib/content";
import type { FoundingSlot, PaymentView, PricingTier } from "./types";

export const FOUNDING_TOTAL_CENTS = 150_000;
export const FOUNDING_DEPOSIT_CENTS = 75_000;
export const FOUNDING_BALANCE_CENTS = 75_000;
export const STANDARD_TOTAL_CENTS = 175_000;
export const STANDARD_DEPOSIT_CENTS = 87_500;
export const STANDARD_BALANCE_CENTS = 87_500;
export const ALWAYS_CURRENT_PASS_AUD = 79;

export function centsForTier(tier: PricingTier): { deposit: number; balance: number } {
  if (tier === "founding") {
    return { deposit: FOUNDING_DEPOSIT_CENTS, balance: FOUNDING_BALANCE_CENTS };
  }
  return { deposit: STANDARD_DEPOSIT_CENTS, balance: STANDARD_BALANCE_CENTS };
}

export function foundingDepositLink(): string {
  return COMPANY.stripeFounding;
}

export function paymentView(order: {
  payment_links_visible: boolean;
  pricing_tier: PricingTier | null;
  founding_slot: FoundingSlot | null;
  deposit_cents: number | null;
  balance_cents: number | null;
  deposit_paid_at: string | null;
  balance_paid_at: string | null;
}): PaymentView {
  const visible = Boolean(order.payment_links_visible && order.pricing_tier);
  const founding = order.pricing_tier === "founding";
  return {
    visible,
    tier: order.pricing_tier,
    founding_slot: order.founding_slot,
    deposit_aud: order.deposit_cents != null ? order.deposit_cents / 100 : null,
    balance_aud: order.balance_cents != null ? order.balance_cents / 100 : null,
    deposit_link: visible && founding ? foundingDepositLink() : null,
    // The codebase currently holds one $750 Founding Client Payment Link.
    // The same $750 link is shown for the founding balance; standard-package
    // links are not in the codebase, so reserved standard clients see amounts
    // and wait for Anaxa to supply the existing Stripe link through ops.
    balance_link: visible && founding ? foundingDepositLink() : null,
    deposit_paid_at: order.deposit_paid_at,
    balance_paid_at: order.balance_paid_at,
    gst_note: COMPANY.gstNote,
  };
}

export function audFromCents(cents: number | null | undefined): string {
  if (cents == null) return "—";
  return `$${(cents / 100).toLocaleString("en-AU", { maximumFractionDigits: 0 })}`;
}
