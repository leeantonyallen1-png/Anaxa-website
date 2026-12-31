import { COMPANY } from "@/lib/content";
import { balanceLinkFor, depositLinkFor, paymentLinksEnabled } from "./payment-links";
import type { FoundingSlot, PaymentView, PricingTier } from "./types";

export const FOUNDING_TOTAL_CENTS = 99_500;
export const FOUNDING_DEPOSIT_CENTS = 49_750;
export const FOUNDING_BALANCE_CENTS = 49_750;
export const STANDARD_TOTAL_CENTS = 125_000;
export const STANDARD_DEPOSIT_CENTS = 62_500;
export const STANDARD_BALANCE_CENTS = 62_500;
export const ALWAYS_CURRENT_PASS_AUD = 79;
export const BALANCE_INVOICE_FALLBACK = "balance invoice will be sent by Anaxa";
export const PAYMENT_HELD_COPY = "Your place is held. Payment details will follow shortly.";

export function centsForTier(tier: PricingTier): { deposit: number; balance: number } {
  if (tier === "founding") {
    return { deposit: FOUNDING_DEPOSIT_CENTS, balance: FOUNDING_BALANCE_CENTS };
  }
  return { deposit: STANDARD_DEPOSIT_CENTS, balance: STANDARD_BALANCE_CENTS };
}

export function formatAud(cents: number | null | undefined): string {
  if (cents == null) return "—";
  const dollars = cents / 100;
  const fraction = cents % 100 === 0 ? 0 : 2;
  return `$${dollars.toLocaleString("en-AU", { minimumFractionDigits: fraction, maximumFractionDigits: 2 })}`;
}

function paymentCopy(order: {
  pricing_tier: PricingTier | null;
  founding_slot: FoundingSlot | null;
  deposit_cents: number | null;
  balance_cents: number | null;
}): string | null {
  if (!order.pricing_tier || order.deposit_cents == null) return null;
  const deposit = formatAud(order.deposit_cents);
  const balance = formatAud(order.balance_cents ?? 0);
  const total = formatAud(order.deposit_cents + (order.balance_cents ?? 0));
  if (order.pricing_tier === "standard") {
    return `Standard package · ${total} AUD · ${deposit} deposit / ${balance} on delivery.`;
  }
  return `Founding Client Offer ${order.founding_slot ?? ""} · ${total} AUD · ${deposit} deposit / ${balance} on delivery.`.replace(
    "  ",
    " ",
  );
}

export function paymentView(order: {
  payment_links_visible: boolean;
  pricing_tier: PricingTier | null;
  founding_slot: FoundingSlot | null;
  deposit_cents: number | null;
  balance_cents: number | null;
  deposit_paid_at: string | null;
  balance_paid_at: string | null;
  customer_approved_at: string | null;
  status: string;
}): PaymentView {
  const reserved = Boolean(order.payment_links_visible && order.pricing_tier);
  const linksEnabled = reserved && paymentLinksEnabled();
  const balanceDue =
    reserved &&
    Boolean(order.deposit_paid_at) &&
    !order.balance_paid_at &&
    (Boolean(order.customer_approved_at) || order.status === "awaiting_balance" || order.status === "approved");
  const depositLink = linksEnabled && !order.deposit_paid_at ? depositLinkFor(order.pricing_tier) : null;
  const balanceLink = linksEnabled && balanceDue ? balanceLinkFor(order.pricing_tier) : null;
  const totalCents =
    order.deposit_cents != null ? order.deposit_cents + (order.balance_cents ?? 0) : null;
  return {
    visible: reserved,
    links_enabled: linksEnabled,
    held_message: reserved && !linksEnabled ? PAYMENT_HELD_COPY : null,
    tier: order.pricing_tier,
    founding_slot: order.founding_slot,
    deposit_aud: order.deposit_cents != null ? order.deposit_cents / 100 : null,
    balance_aud: order.balance_cents != null ? order.balance_cents / 100 : null,
    total_aud: totalCents != null ? totalCents / 100 : null,
    deposit_link: depositLink,
    balance_link: balanceLink,
    balance_fallback: linksEnabled && balanceDue && !balanceLink ? BALANCE_INVOICE_FALLBACK : null,
    payment_copy: paymentCopy(order),
    deposit_paid_at: order.deposit_paid_at,
    balance_paid_at: order.balance_paid_at,
    gst_note: COMPANY.gstNote,
  };
}

export function audFromCents(cents: number | null | undefined): string {
  return formatAud(cents);
}
