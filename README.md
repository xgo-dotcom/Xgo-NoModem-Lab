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
