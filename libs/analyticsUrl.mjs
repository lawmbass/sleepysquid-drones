const PLACEHOLDER = "[redacted]";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const HEX_TOKEN_RE = /^[0-9a-f]{16,}$/i;
const NUMERIC_ID_RE = /^\d+$/;
const EMAIL_RE = /^[^/\s]+@[^/\s]+\.[^/\s]+$/;
const STRIPE_ID_RE =
  /^(cus|in|sub|pi|ch|price|prod|si|ii|cs|seti|pm|tok|inv)_[A-Za-z0-9]+$/;
const OPAQUE_TOKEN_RE = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9_-]{20,}$/;

// Path parents whose next segment is a person, booking, invoice, or similar id.
const RESOURCE_PARENTS = new Set([
  "bookings",
  "clients",
  "users",
  "listings",
  "invoices",
  "invitations",
  "promos",
  "stripe-coupons",
]);

// Static children of those parents that are route names, not identifiers.
const STATIC_SEGMENTS = new Set([
  "create",
  "logins",
  "invite",
  "cleanup-duplicates",
  "validate",
  "cancel",
  "restore",
  "resend",
  "send",
  "void",
  "invoices",
  "index",
  "overview",
  "products",
  "recipients",
]);

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function looksIdentifying(segment) {
  return (
    UUID_RE.test(segment) ||
    HEX_TOKEN_RE.test(segment) ||
    NUMERIC_ID_RE.test(segment) ||
    EMAIL_RE.test(segment) ||
    STRIPE_ID_RE.test(segment) ||
    OPAQUE_TOKEN_RE.test(segment)
  );
}

function shouldRedact(segment, previous) {
  if (!segment) return false;
  const decoded = decodeSegment(segment);
  if (looksIdentifying(decoded)) return true;
  return Boolean(
    previous && RESOURCE_PARENTS.has(previous) && !STATIC_SEGMENTS.has(decoded),
  );
}

export function sanitizeAnalyticsPath(pathname) {
  const parts = String(pathname || "/").split("/");
  return parts
    .map((segment, index) =>
      shouldRedact(segment, parts[index - 1]) ? PLACEHOLDER : segment,
    )
    .join("/");
}

const DROPPED_PATHS = [
  "/dashboard",
  "/admin",
  "/login",
  "/signup",
  "/invite",
  "/reset-password",
  "/forgot-password",
  "/verify-email",
  "/verify-email-change",
  "/access-denied",
  "/preview",
];

export function shouldDropAnalyticsPath(pathname) {
  const path = String(pathname || "/").replace(/\/+$/, "") || "/";
  return DROPPED_PATHS.some((route) => path === route || path.startsWith(`${route}/`));
}

function pathnameFromUrl(rawUrl) {
  const input = String(rawUrl || "");
  const absolute = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(input);
  try {
    const url = absolute
      ? new URL(input)
      : new URL(input, "https://drones.sleepysquid.com");
    return url.pathname;
  } catch {
    return input.split("#")[0].split("?")[0] || "/";
  }
}

export function sanitizeAnalyticsUrl(rawUrl) {
  const input = String(rawUrl || "");
  const absolute = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(input);
  let url;
  try {
    url = absolute
      ? new URL(input)
      : new URL(input, "https://drones.sleepysquid.com");
  } catch {
    return input.split("#")[0].split("?")[0];
  }
  url.search = "";
  url.hash = "";
  url.pathname = sanitizeAnalyticsPath(url.pathname);
  return absolute ? url.toString() : url.pathname;
}

export function beforeSendAnalytics(event) {
  if (!event || typeof event.url !== "string") return event;
  if (shouldDropAnalyticsPath(pathnameFromUrl(event.url))) return null;
  return {
    ...event,
    url: sanitizeAnalyticsUrl(event.url),
  };
}
