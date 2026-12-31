import { COMPANY } from "@/lib/content";
import type { FoundingSlot, PaymentView, PricingTier } from "./types";

export const FOUNDING_TOTAL_CENTS = 150_000;
export const FOUNDING_DEPOSIT_CENTS = 75_000;
export const FOUNDING_BALANCE_CENTS = 75_000;
export const STANDARD_TOTAL_CENTS = 175_000;
export const ALWAYS_CURRENT_PASS_AUD = 79;
export const FOUNDING_FULL_PAYMENT_LINK = "https://buy.stripe.com/3cI6oGdLOaFF81Sbbl0ZW01";
export const STANDARD_PAYMENT_COPY = "$1,750 AUD flat (no GST) — payment details issued on reservation";
export const BALANCE_INVOICE_FALLBACK = "balance invoice will be sent by Anaxa";

export function centsForTier(tier: PricingTier): { deposit: number; balance: number } {
  if (tier === "founding") {
    return { deposit: FOUNDING_DEPOSIT_CENTS, balance: FOUNDING_BALANCE_CENTS };
  }
  // Standard is a flat $1,750. No $875/$875 split has been approved.
  return { deposit: STANDARD_TOTAL_CENTS, balance: 0 };
}

export function foundingDepositLink(): string {
  return COMPANY.stripeFounding;
}

export function foundingBalanceLink(): string | null {
  const value = process.env.ANAXA_FOUNDING_BALANCE_LINK?.trim() ?? "";
  return value || null;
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
  const balanceLink = visible && founding ? foundingBalanceLink() : null;
  return {
    visible,
    tier: order.pricing_tier,
    founding_slot: order.founding_slot,
    deposit_aud: founding && order.deposit_cents != null ? order.deposit_cents / 100 : null,
    balance_aud: founding && order.balance_cents != null ? order.balance_cents / 100 : null,
    total_aud: order.pricing_tier === "standard" ? STANDARD_TOTAL_CENTS / 100 : FOUNDING_TOTAL_CENTS / 100,
    deposit_link: visible && founding ? foundingDepositLink() : null,
    full_link: visible && founding ? FOUNDING_FULL_PAYMENT_LINK : null,
    balance_link: balanceLink,
    balance_fallback: visible && founding && !balanceLink ? BALANCE_INVOICE_FALLBACK : null,
    payment_copy:
      order.pricing_tier === "standard"
        ? STANDARD_PAYMENT_COPY
        : founding
          ? `Founding Client Offer ${order.founding_slot ?? ""} · $1,500 AUD · $750 deposit / $750 on delivery.`.replace(
              "  ",
              " ",
            )
          : null,
    deposit_paid_at: order.deposit_paid_at,
    balance_paid_at: order.balance_paid_at,
    gst_note: COMPANY.gstNote,
  };
}

export function audFromCents(cents: number | null | undefined): string {
  if (cents == null) return "—";
  return `$${(cents / 100).toLocaleString("en-AU", { maximumFractionDigits: 0 })}`;
}
