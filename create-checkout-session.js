const Stripe = require("stripe");
const { getSiteOrigin, isTrustedOrigin, setSecurityHeaders } = require("./_lib/security");

module.exports = async (request, response) => {
  setSecurityHeaders(response);
  if (request.method !== "POST") return response.status(405).json({ error: "method_not_allowed" });
  if (!isTrustedOrigin(request)) return response.status(403).json({ error: "untrusted_origin" });

  try {
    const origin = getSiteOrigin();
    if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_PREMIUM_PRICE_ID) throw new Error("missing_payment_configuration");
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: process.env.STRIPE_PREMIUM_PRICE_ID, quantity: 1 }],
      success_url: `${origin}/premium-success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/premium.html?payment=cancelled`,
      allow_promotion_codes: true
    });
    return response.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Unable to create Premium checkout");
    return response.status(500).json({ error: "checkout_unavailable" });
  }
};
