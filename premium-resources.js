const Stripe = require("stripe");
const {
  clearPremiumSession,
  isActivePremiumSubscription,
  readPremiumSessionId,
  setSecurityHeaders
} = require("./_lib/security");

const resources = [
  { number: "01", title: "Check-list portfolio", items: ["Présentation claire et accessible", "Un projet expliqué, pas seulement montré", "Version mobile contrôlée", "Lien GitHub ou démo en ligne"] },
  { number: "02", title: "Grille de relecture", items: ["HTML sémantique et titres hiérarchisés", "Contraste et navigation clavier", "CSS organisé par composants", "JavaScript sans erreurs console"] },
  { number: "03", title: "Avant de publier", items: ["Tester sur mobile et ordinateur", "Optimiser images et police", "Ajouter titre et description SEO", "Partager un lien qui fonctionne"] }
];

module.exports = async (request, response) => {
  setSecurityHeaders(response);
  if (request.method !== "GET") return response.status(405).json({ error: "method_not_allowed" });

  const sessionId = readPremiumSessionId(request);
  if (!sessionId || !process.env.STRIPE_SECRET_KEY) return response.status(403).json({ error: "premium_access_required" });

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["subscription"] });
    if (!isActivePremiumSubscription(session)) {
      clearPremiumSession(response);
      return response.status(403).json({ error: "premium_access_required" });
    }
    return response.status(200).json({ resources });
  } catch {
    clearPremiumSession(response);
    return response.status(403).json({ error: "premium_access_required" });
  }
};
