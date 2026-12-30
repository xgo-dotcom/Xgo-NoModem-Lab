// Xgo NoModem Lab tests — run: node test.js
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
function has(name, s) { ok(name, html.includes(s)); }

// files
["index.html","README.md","test.js","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md", ".gitignore", "SECURITY.md","SUPPORT.md"]
  .forEach(f => ok("file exists " + f, fs.existsSync(path.join(dir, f))));
const lic = fs.readFileSync(path.join(dir, "LICENSE"), "utf8");
ok("LICENSE All Rights Reserved", lic.includes("All Rights Reserved") && lic.includes("Joel Garland / Xgo"));
ok("CODEOWNERS Joel", fs.readFileSync(path.join(dir, "CODEOWNERS"), "utf8").includes("@xgo-dotcom"));
const contrib = fs.readFileSync(path.join(dir, "CONTRIBUTING.md"), "utf8");
ok("CONTRIBUTING ask-first", /ask/i.test(contrib) && /pull request/i.test(contrib));

// identity / style
has("title", "Xgo NoModem Lab");
has("version v1000.0", "v1000.0");
has("viewport phone", 'name="viewport"');
has("left rail", 'class="rail"');
has("rail fixed 56px", "width:56px");
has("body padding for rail", "padding-left:64px");
has("max container 760", "max-width:760px");
has("copyright footer", "© 2026 Joel Garland / Xgo — All Rights Reserved");
has("simulator only badge", "SIMULATOR ONLY");
has("lab-only badge", "LAB-ONLY");
has("honest demo limits", "Honest demo limits");
has("no network calls claim", "no network calls");
has("fake demo data labelled", "fake demo data");

// safety: no real capability
ok("no fetch", !/\bfetch\s*\(/.test(html));
ok("no XHR", !html.includes("XMLHttpRequest"));
ok("no eval", !/\beval\s*\(/.test(html));
ok("no websocket", !html.includes("WebSocket"));
ok("no external http src", !/src="https?:/.test(html));
const readmeBuy = fs.readFileSync(path.join(dir, "README.md"), "utf8");
ok("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'));
ok("no external http href (Stripe/PayPal subscription allowlisted)", !/href="https?:/.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'')));
has("no real authentication", "no real authentication");
has("cannot connect to carriers", "cannot connect to Telstra");
has("no impersonation", "No network impersonation");
has("no SIM cloning", "No SIM cloning");
has("unauthorised transmission warning", "No unauthorised cellular transmission");
has("ACMA mentioned", "ACMA");
has("shielded lab", "shielded");

// pages
["home","phone","chip","iq","scan","timing","softsim","legal","quiz","report","settings"]
  .forEach(p => { has("page " + p, 'id="page-' + p + '"'); has("rail button " + p, 'data-page="' + p + '"'); });
ok("11 pages", (html.match(/class="page/g) || []).length === 11);

// features
has("ESP32-S3", "ESP32-S3");
has("$5 chip", "$5");
has("raw I/Q", "raw I/Q");
has("esp-sdr concept", "esp-sdr");
has("phone UI clock", 'id="phClock"');
has("dial pad", 'id="dialPad"');
has("demo call button", 'id="phCall"');
has("hang up", 'id="phHang"');
has("chip diagram", "chipbox");
has("IQ canvas", 'id="iqCanvas"');
has("frequency slider", 'id="fq"');
has("amplitude slider", 'id="amp"');
has("noise slider", 'id="noise"');
has("SNR readout", 'id="snrVal"');
has("cell scan button", 'id="scanBtn"');
has("demo cells labelled", "DEMO-CELL-01");
has("receive-only note", "receive-only");
has("timing canvas", 'id="timeCanvas"');
has("4ms deadline", "4ms deadline");
has("delay slider", 'id="delay"');
has("SoftSIM explainer", "SoftSIM explainer");
has("demo challenge", 'id="simBtn"');
has("legal checklist", 'id="legalList"');
has("quiz", 'id="quizBox"');
has("report", 'id="reportBox"');
has("print button", 'id="printBtn"');
has("settings text size", 'id="setFs"');
has("settings speed", 'id="setSpeed"');
has("reset", 'id="setReset"');

// JS wiring
has("go() navigation", "function go(");
has("drawIQ", "function drawIQ(");
has("requestAnimationFrame", "requestAnimationFrame");
has("delayUI", "function delayUI(");
has("legalUI", "function legalUI(");
has("renderQuiz", "function renderQuiz(");
has("renderReport", "function renderReport(");
has("fakeHash demo", "function fakeHash(");
has("escape dial input", 'replace(/</g');
ok("script balanced", (html.match(/<script>/g)||[]).length === (html.match(/<\/script>/g)||[]).length);
ok("html closed", html.trim().endsWith("</html>"));
ok("no TODO", !html.includes("TODO"));
ok("size sane >15k", html.length > 15000);
ok("size sane <140k with v4 hero", html.length < 140000);

// quiz / legal content counts (in source)
ok("5 quiz questions", (html.match(/\{q:"/g) || []).length === 5);
ok("4 demo cells", (html.match(/DEMO-CELL|LAB-CELL/g) || []).length >= 4);

// phone width: no fixed widths over 375 except canvas/container
const widths = [...html.matchAll(/(?:^|[;{])\s*width:(\d+)px/g)].map(m => +m[1]);
ok("no fixed width >760", widths.every(w => w <= 760));
ok("phone mock <=300", html.includes("max-width:300px"));

const specReadme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
ok('spec v1000 privacy note',html.includes('Local/offline-first privacy'));
ok('spec data stays on device',html.includes('data stays on this device'));
ok('spec no-overflow guard',html.includes('overflow-x:hidden')&&html.includes('max-width:100%'));
ok('spec focus visible',html.includes(':focus-visible'));
ok('spec reduced motion',html.includes('prefers-reduced-motion'));
ok('spec aria-current rail',html.includes('aria-current'));
ok('spec README section',specReadme.includes('## New specifications v1000.0'));
ok('spec README guide+promo',specReadme.includes('guide.png')&&specReadme.includes('promo.mp4'));
ok('spec README permission rules',specReadme.includes('moelzy merges')&&specReadme.includes('All Rights Reserved'));
console.log(`\n${pass}/${pass + fail} tests pass`);
process.exit(fail ? 1 : 0);
