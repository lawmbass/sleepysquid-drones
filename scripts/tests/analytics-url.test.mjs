import assert from "node:assert/strict";
import test from "node:test";
import {
  beforeSendAnalytics,
  sanitizeAnalyticsUrl,
} from "../../libs/analyticsUrl.mjs";

test("strips query strings and hashes from tracked URLs", () => {
  assert.equal(
    sanitizeAnalyticsUrl(
      "https://drones.sleepysquid.com/?service=inspection&package=roof-property-condition#booking",
    ),
    "https://drones.sleepysquid.com/",
  );
  assert.equal(
    sanitizeAnalyticsUrl("/faq?ref=mike4821#top"),
    "/faq",
  );
  assert.equal(
    sanitizeAnalyticsUrl("/privacy?utm_source=newsletter#choices"),
    "/privacy",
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
      "/clients/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    ),
    "/clients/[redacted]",
  );
});

test("beforeSend returns the event with a sanitized URL", () => {
  const event = {
    type: "pageview",
    url: "https://drones.sleepysquid.com/privacy?utm_source=footer#choices",
  };
  assert.deepEqual(beforeSendAnalytics(event), {
    type: "pageview",
    url: "https://drones.sleepysquid.com/privacy",
  });
});

test("beforeSend drops sign-in, account, admin, and preview pages", () => {
  const dropped = [
    "/dashboard",
    "/dashboard?section=bookings",
    "/admin",
    "/admin/bot-rules",
    "/login",
    "/login?link=secret-token",
    "/signup",
    "/invite",
    "/invite?token=abc123secret",
    "/reset-password?token=deadbeef",
    "/forgot-password",
    "/verify-email?token=abc",
    "/verify-email-change?token=abc",
    "/access-denied?reason=inactive",
    "/preview",
    "/preview/bot-rules",
    "/preview/connected-sources?state=green",
    "https://drones.sleepysquid.com/dashboard/settings#top",
  ];
  for (const url of dropped) {
    assert.equal(beforeSendAnalytics({ type: "pageview", url }), null, url);
  }

  assert.equal(
    beforeSendAnalytics({
      type: "pageview",
      url: "https://drones.sleepysquid.com/verify-email-change",
    }),
    null,
  );
  assert.deepEqual(
    beforeSendAnalytics({
      type: "pageview",
      url: "https://drones.sleepysquid.com/faq",
    }),
    {
      type: "pageview",
      url: "https://drones.sleepysquid.com/faq",
    },
  );
});
