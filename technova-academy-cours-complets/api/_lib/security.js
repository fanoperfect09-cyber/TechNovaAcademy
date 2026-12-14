const crypto = require("crypto");

const premiumCookieName = "technova_premium";
const cookieMaxAge = 60 * 60 * 24 * 7;

const setSecurityHeaders = (response) => {
  response.setHeader("Cache-Control", "no-store, max-age=0");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "same-origin");
};

const getSiteOrigin = () => {
  const configuredUrl = process.env.SITE_URL;
  if (!configuredUrl) throw new Error("missing_site_url");

  const url = new URL(configuredUrl);
  const isLocalhost = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "https:" && !isLocalhost) throw new Error("site_url_must_use_https");
  return url.origin;
};

const isTrustedOrigin = (request) => {
  const origin = request.headers.origin;
  if (typeof origin !== "string") return false;
  try {
    return origin === getSiteOrigin();
  } catch {
    return false;
  }
};

const getCookieSecret = () => {
  const secret = process.env.PREMIUM_COOKIE_SECRET;
  if (!secret || secret.length < 32) throw new Error("missing_premium_cookie_secret");
  return secret;
};

const sign = (value) => crypto.createHmac("sha256", getCookieSecret()).update(value).digest("base64url");

const createPremiumToken = (sessionId) => {
  const payload = Buffer.from(JSON.stringify({ sessionId, expiresAt: Date.now() + (cookieMaxAge * 1000) })).toString("base64url");
  return `${payload}.${sign(payload)}`;
};

const readCookie = (request, name) => {
  const cookies = request.headers.cookie || "";
  const prefix = `${name}=`;
  const value = cookies.split(";").map((item) => item.trim()).find((item) => item.startsWith(prefix));
  return value ? value.slice(prefix.length) : null;
};

const readPremiumSessionId = (request) => {
  const token = readCookie(request, premiumCookieName);
  if (!token) return null;

  const separator = token.lastIndexOf(".");
  if (separator < 1) return null;
  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);

  try {
    const expected = Buffer.from(sign(payload));
    const received = Buffer.from(signature);
    if (expected.length !== received.length || !crypto.timingSafeEqual(expected, received)) return null;
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (typeof decoded.sessionId !== "string" || !decoded.sessionId.startsWith("cs_") || decoded.expiresAt < Date.now()) return null;
    return decoded.sessionId;
  } catch {
    return null;
  }
};

const appendCookie = (response, value) => {
  const current = response.getHeader("Set-Cookie");
  const next = current ? [...(Array.isArray(current) ? current : [current]), value] : [value];
  response.setHeader("Set-Cookie", next);
};

const setPremiumSession = (response, sessionId) => {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  appendCookie(response, `${premiumCookieName}=${createPremiumToken(sessionId)}; Path=/; Max-Age=${cookieMaxAge}; HttpOnly; SameSite=Lax${secure}`);
};

const clearPremiumSession = (response) => {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  appendCookie(response, `${premiumCookieName}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`);
};

const isActivePremiumSubscription = (session) => {
  const subscription = session?.subscription;
  const validStatus = subscription && typeof subscription !== "string" && ["active", "trialing"].includes(subscription.status);
  const validPayment = ["paid", "no_payment_required"].includes(session?.payment_status);
  const priceId = process.env.STRIPE_PREMIUM_PRICE_ID;
  const priceMatches = validStatus && subscription.items?.data?.some((item) => item.price?.id === priceId);
  return session?.mode === "subscription" && validStatus && validPayment && Boolean(priceId) && priceMatches;
};

module.exports = {
  clearPremiumSession,
  getSiteOrigin,
  isActivePremiumSubscription,
  isTrustedOrigin,
  readPremiumSessionId,
  setPremiumSession,
  setSecurityHeaders
};
