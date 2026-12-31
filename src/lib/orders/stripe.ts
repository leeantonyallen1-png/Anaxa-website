export async function verifyStripeReference(reference: string): Promise<{
  checked: boolean;
  paid: boolean | null;
  detail: string;
}> {
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!key) {
    return { checked: false, paid: null, detail: "STRIPE_SECRET_KEY is not set; payment stays manually marked." };
  }
  const ref = reference.trim();
  if (!ref) {
    return { checked: true, paid: false, detail: "A Stripe reference is required for API verification." };
  }

  const path = ref.startsWith("cs_")
    ? `/v1/checkout/sessions/${encodeURIComponent(ref)}`
    : ref.startsWith("pi_")
      ? `/v1/payment_intents/${encodeURIComponent(ref)}`
      : ref.startsWith("ch_")
        ? `/v1/charges/${encodeURIComponent(ref)}`
        : null;
  if (!path) {
    return {
      checked: true,
      paid: null,
      detail: "Reference is not a Checkout Session, PaymentIntent or Charge id; recorded without API verification.",
    };
  }

  try {
    const response = await fetch(`https://api.stripe.com${path}`, {
      headers: { Authorization: `Bearer ${key}` },
    });
    const payload = (await response.json()) as {
      payment_status?: string;
      status?: string;
      paid?: boolean;
      error?: { message?: string };
    };
    if (!response.ok) {
      return { checked: true, paid: false, detail: payload.error?.message || "Stripe lookup failed." };
    }
    const paid =
      payload.payment_status === "paid" ||
      payload.status === "succeeded" ||
      payload.paid === true;
    return { checked: true, paid, detail: paid ? "Stripe reports this reference as paid." : "Stripe does not report this reference as paid." };
  } catch {
    return { checked: true, paid: null, detail: "Stripe could not be reached; reference recorded for manual review." };
  }
}
