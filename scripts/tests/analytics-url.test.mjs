import assert from "node:assert/strict";
import test from "node:test";
import {
  beforeSendAnalytics,
  sanitizeAnalyticsUrl,
} from "../../libs/analyticsUrl.mjs";

test("strips query strings and hashes from tracked URLs", () => {
  assert.equal(
    sanitizeAnalyticsUrl(
      "https://drones.sleepysquid.com/invite?token=abc123secret#section",
    ),
    "https://drones.sleepysquid.com/invite",
  );
  assert.equal(
    sanitizeAnalyticsUrl(
      "https://drones.sleepysquid.com/login?link=login-token&callbackUrl=https%3A%2F%2Fdrones.sleepysquid.com%2Fdashboard",
    ),
    "https://drones.sleepysquid.com/login",
  );
  assert.equal(
    sanitizeAnalyticsUrl("/reset-password?token=deadbeef#form"),
    "/reset-password",
  );
});

test("keeps public marketing paths unchanged", () => {
  assert.equal(
    sanitizeAnalyticsUrl("https://drones.sleepysquid.com/"),
    "https://drones.sleepysquid.com/",
  );
  assert.equal(
    sanitizeAnalyticsUrl(
      "https://drones.sleepysquid.com/services/real-estate-drone-photography",
    ),
    "https://drones.sleepysquid.com/services/real-estate-drone-photography",
  );
  assert.equal(
    sanitizeAnalyticsUrl("https://drones.sleepysquid.com/areas/clinton-md"),
    "https://drones.sleepysquid.com/areas/clinton-md",
  );
  assert.equal(
    sanitizeAnalyticsUrl("/api/admin/clients/logins"),
    "/api/admin/clients/logins",
  );
  assert.equal(
    sanitizeAnalyticsUrl("/api/admin/bookings/create"),
    "/api/admin/bookings/create",
  );
});

test("replaces identifying path segments with a placeholder", () => {
  assert.equal(
    sanitizeAnalyticsUrl(
      "https://drones.sleepysquid.com/api/admin/bookings/2c1a0b7e-4d3f-4a91-9c2b-7e6d5a4c3b2a",
    ),
    "https://drones.sleepysquid.com/api/admin/bookings/[redacted]",
  );
  assert.equal(
    sanitizeAnalyticsUrl("/api/admin/users/42"),
    "/api/admin/users/[redacted]",
  );
  assert.equal(
    sanitizeAnalyticsUrl("/api/admin/clients/jane@example.com"),
    "/api/admin/clients/[redacted]",
  );
  assert.equal(
    sanitizeAnalyticsUrl(
      "/api/admin/invoicing/invoices/in_1NqExampleInvoiceId",
    ),
    "/api/admin/invoicing/invoices/[redacted]",
  );
  assert.equal(
    sanitizeAnalyticsUrl(
      "/invite/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    ),
    "/invite/[redacted]",
  );
});

test("beforeSend returns the event with a sanitized URL", () => {
  const event = {
    type: "pageview",
    url: "https://drones.sleepysquid.com/dashboard?section=bookings&invite=secret-token#top",
  };
  assert.deepEqual(beforeSendAnalytics(event), {
    type: "pageview",
    url: "https://drones.sleepysquid.com/dashboard",
  });
});
