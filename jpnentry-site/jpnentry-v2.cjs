// JPNentry model v2 overlay (2026-12-30): replaces the generated homepage
// with LANDING_V2 (+ New Year banner) and adds the static front-ends for
// /intake and /pay. The Node backends for intake/payment are NOT attached
// to this static deployment: intake submissions return an honest email
// fallback, and /pay is DEMO-LOCKED (registry lookup only, checkout
// refused) until the payment-form runbook's user steps are completed.
// All other generated pages/routes are left untouched.
const fs = require("node:fs");
const path = require("node:path");
const dist = path.join(__dirname, "dist");
const copy = (src, dest) => {
  const target = path.join(dist, dest);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(__dirname, src), target);
  console.log("jpnentry-v2:", dest, "written");
};
copy("v2/landing.html", "index.html");
copy("v2/intake.html", "intake/index.html");
copy("v2/pay.html", "pay/index.html");
