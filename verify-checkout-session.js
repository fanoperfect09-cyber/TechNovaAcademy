const Stripe = require("stripe");
const { isActivePremiumSubscription, setPremiumSession, setSecurityHeaders } = require("./_lib/security");

module.exports = async (request, response) => {
  setSecurityHeaders(response);
  if (request.method !== "GET") return response.status(405).json({ error: "method_not_allowed" });

  const sessionId = request.query.session_id;
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
    return response.status(400).json({ error: "invalid_session" });
  }

  try {
    if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_PREMIUM_PRICE_ID) throw new Error("missing_payment_configuration");
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["subscription"] });
    const active = isActivePremiumSubscription(session);
    if (active) setPremiumSession(response, sessionId);
    return response.status(200).json({ active: Boolean(active) });
  } catch {
    console.error("Unable to verify Premium checkout");
    return response.status(500).json({ error: "verification_unavailable" });
  }
};
