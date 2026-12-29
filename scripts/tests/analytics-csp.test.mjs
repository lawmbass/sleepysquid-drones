import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

test("page Content-Security-Policy allows the Vercel Web Analytics script", () => {
  const middleware = fs.readFileSync(new URL("../../middleware.js", import.meta.url), "utf8");
  assert.match(middleware, /Content-Security-Policy/);
  assert.match(middleware, /script-src[^"]*https:\/\/va\.vercel-scripts\.com/);
  assert.match(middleware, /connect-src[^"]*https:\/\/va\.vercel-scripts\.com/);
  assert.match(middleware, /connect-src[^"]*https:\/\/vitals\.vercel-insights\.com/);
});
