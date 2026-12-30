# Xgo NoModem Lab — v1000.0

Original educational simulator by **Joel Garland / Xgo**, inspired by the
concept in the video *"This GitHub Repo Turns a $5 Wi-Fi Chip Into a 4G
Phone"* (the `jonathanmuller/NoModem` project — ESP32-S3 + esp-sdr raw
radio, software LTE stack, 4ms uplink timing, SoftSIM, receive-only cell
scanner). Concept inspiration credited; **all code, text and branding here
are original — no code was copied.**

## What it does (simulated)

- Simulated phone UI with demo dialler and demo call log
- ESP32-S3 chip diagram — why a $5 Wi-Fi chip with no modem is the trick
- I/Q raw-sample waveform canvas (frequency / amplitude / noise sliders)
- Simulated LTE cell scan with clearly labelled fake demo towers
- 4ms LTE uplink timing visualiser
- SoftSIM challenge/response explainer (made-up demo keys)
- Legal / lab-only checklist (Australia)
- Quiz, printable report, settings
- Dark terminal style, left-hand scrolling icon rail, phone-first

## Honest limits

**Simulator only.** No real cellular/LTE stack, no SoftSIM authentication,
no radio hardware access, no network calls, no instructions to connect to
real carriers. Every tower, signal, key and call is fake demo data.

In Australia, transmitting on cellular bands without authorisation is not
allowed, and impersonating a carrier or another subscriber is illegal.
Real experiments belong in an authorised, shielded lab only.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Tests

```
node test.js
```

## Contributing

Ask first — see `CONTRIBUTING.md`. Pull requests only, at least one
approval from Joel, and Joel merges. Nobody codes on this project without
permission.

© 2026 Joel Garland / Xgo — All Rights Reserved.

## New specifications v1000.0

Upgraded locally to the Xgo new specifications (28 Dec 2026): v1000.0
label visible in-app, left-hand scrolling icon rail with every button
working (active page marked for assistive tech), phone-first layout
with everything in line and no horizontal overflow at 390px, dark
terminal design, honest demo limits in-app and below, and
local/offline-first privacy — no network calls, your data stays on
this device.

### How to use

1. Open `index.html` in any browser (phone-first; use the left-hand scrolling icon rail to move between pages).
2. Try the simulated phone, then the ESP32-S3 chip page to see why raw I/Q samples are the trick.
3. Play with the I/Q waveform sliders, run the demo cell scan and the 4ms timing demo.
4. Run the SoftSIM demo challenge (made-up keys), read the legal/lab-only checklist, try the quiz and print the report.

### Honest limits

Educational simulator only, lab-only — it does not connect to any real network, has no LTE stack, no SoftSIM authentication, no radio hardware access and makes no network calls. Never clone, copy or impersonate someone else's SIM or identity. Not affiliated with Espressif or any carrier; concept inspiration credited in the README, all code and text original.

### Guide and promo

In the GitHub package, see the step-by-step guide picture
`guide.png` and the short promo video `promo.mp4` — they show what
this package does before you open it.

### Permission rules and licence

Ask first: open an issue and get permission before coding on this
project. Pull request only — no direct pushes — with at least one
approval, and moelzy merges. All Rights Reserved © 2026 Joel
Garland / Xgo — do not copy, redistribute or use commercially
without permission (see `LICENSE`).

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.

## Files (17 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support and help

For support or help with this package, contact Xgo through the place you bought or downloaded it from, and say which package and version (v1000.0) you are using and what happened. Never send your password, card details or one-time codes to anyone — Xgo will never ask for them. Payment help and cancellations are handled safely inside Stripe (or PayPal once live) through the checkout link in the app where shown, not by bank transfer, gift card or code. Code changes are ask-first and pull-request only, need moelzy's approval, and only moelzy merges.

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo NoModem Lab uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: No real cellular/LTE stack, no SoftSIM authentication, no radio hardware access, no network calls, no….
