<div align="center">

# 🛡️ PassGuard

**A privacy-first password strength and breach checker.**

Score passwords locally, understand exactly what makes them weak, and check
800M+ leaked credentials without ever sending your password anywhere.

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Tests](https://img.shields.io/badge/tests-13%20passing-22c55e)](#-testing)
[![License: MIT](https://img.shields.io/badge/license-MIT-3b82f6)](LICENSE)

[Features](#-features) · [Screenshots](#-screenshots) · [How it works](#-how-it-works) · [Getting started](#-getting-started) · [Credits](#-credits)

</div>

---

<p align="center">
  <img src="docs/screenshots/checker-strong.png" alt="PassGuard analyzing a strong password" width="100%" />
</p>

## ✨ Why PassGuard?

Most "free password checkers" quietly send your password to a server, score it,
and hope you trust them. PassGuard takes the opposite approach:

- **The password never leaves the browser.** Scoring, entropy math, and pattern
  detection are pure TypeScript shipped to the client.
- **Breach checks use k-anonymity.** Only the first 5 characters of a SHA-1
  hash are transmitted — the same model used by
  [Have I Been Pwned](https://haveibeenpwned.com/Passwords).
- **The feedback is actually useful.** Instead of a vague red bar, you get the
  exact reason a password is weak and concrete steps to fix it.

It is a complete, production-shaped Next.js app: typed, tested, documented, and
captured with real screenshots.

## 🚀 Features

| | |
|---|---|
| 🧠 **Local-first analysis** | Entropy, character-pool, pattern, and crack-time estimates run entirely client-side. |
| 🔍 **Breach detection** | Checks against 800M+ leaked passwords via the Pwned Passwords range API. |
| 🎯 **Plain-language feedback** | Detects common passwords, keyboard walks, sequences, repeats, years, and dictionary words. |
| 🔐 **Privacy by design** | No accounts, no cookies, no analytics, no password logging. |
| 🎲 **Strong password generator** | Cryptographically random 20-character suggestions via `crypto.getRandomValues`. |
| 📊 **Live dashboard** | Animated score ring, entropy bits, character pool, crack time, and matched patterns. |
| ♿ **Accessible & responsive** | Semantic markup, keyboard-friendly controls, ARIA labels, mobile-first layout. |
| 🛡️ **Hardened headers** | CSP, `X-Frame-Options`, `nosniff`, referrer policy, and permissions policy. |
| ⏱️ **Rate-limited proxy** | The breach endpoint caps requests per IP to prevent abuse. |

## 📸 Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/checker-strong.png" alt="Strong password result" />
      <p align="center"><sub><b>Strong password</b> — full score, no breaches</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/checker-breached.png" alt="Breached password result" />
      <p align="center"><sub><b>Leaked password</b> — instantly flagged</sub></p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/hero.png" alt="PassGuard landing page" width="100%" />
  <br />
  <sub>The landing page and hero section.</sub>
</p>

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="PassGuard on mobile" width="320" />
  <br />
  <sub>Fully responsive on mobile devices.</sub>
</p>

> All screenshots are generated from the real running app with
> `npm run shots` (see [scripts/screenshot.mjs](scripts/screenshot.mjs)).

## 🧠 How it works

```mermaid
flowchart LR
    A["Password<br/>(browser only)"] --> B["SHA-1 via Web Crypto"]
    B --> C["Take first 5 hex chars"]
    C --> D["POST /api/breach"]
    D --> E["api.pwnedpasswords.com/range"]
    E --> F["~800 hashes in that bucket"]
    F --> G["Compare suffix locally"]
    G --> H["Match count shown"]
```

1. **Local scoring.** `lib/score.ts` computes a character pool, raw entropy,
   and a stack of heuristic penalties (common passwords, keyboard walks,
   sequences, repeats, years, dictionary words). Everything runs in the browser.
2. **Local hashing.** The password is SHA-1 hashed with `crypto.subtle`. Only
   the first 5 hexadecimal characters of that hash are sent to the app's own API
   route.
3. **Proxied lookup.** `/api/breach` validates the prefix, rate-limits the
   caller, and forwards it to the Pwned Passwords range API. The response is a
   list of hash suffixes — the app never learns the full hash either.
4. **Local comparison.** The browser looks up its own suffix in that list and
   displays the count. The upstream service cannot tell which of ~800 hashes
   belongs to you.

### What leaves the browser?

| Data | Sent? | Notes |
|---|---|---|
| Password plaintext | ❌ Never | Scoring is 100% client-side. |
| Full SHA-1 hash | ❌ Never | Stays in the browser tab. |
| 5-char SHA-1 prefix | ✅ Yes | To PassGuard's API, then HIBP. Shared by ~800 hashes. |
| Identity / cookies | ❌ Never | No accounts, no tracking, no analytics. |

## 🧱 Tech stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **Tests:** Vitest
- **Screenshots:** Playwright (uses your installed Edge/Chrome)
- **Data:** [Pwned Passwords](https://haveibeenpwned.com/Passwords) range API
- **Deploy target:** Vercel (or any Node.js host)

## 🏁 Getting started

**Requirements:** Node.js 20+ and npm. No API keys, database, or accounts needed.

```bash
# 1. Clone
git clone https://github.com/SHARAT-S-UNNITHAN/passguard.git
cd passguard

# 2. Install
npm install

# 3. Run the dev server
npm run dev
# → http://localhost:3000
```

### Production build

```bash
npm run build
npm start
```

### 🧪 Testing

```bash
npm test
```

The suite covers common-password detection, entropy scoring, pattern penalties,
score boundaries, and crack-time formatting.

### 📸 Regenerating screenshots

With a production server running on `http://localhost:3000`:

```bash
npm run shots
```

This writes fresh PNGs to `docs/screenshots/`. Set `BASE_URL` to target a
deployed instance instead.

## 📁 Project structure

```text
passguard/
├── app/
│   ├── api/breach/route.ts   # Rate-limited k-anonymity proxy
│   ├── globals.css           # Tailwind v4 theme + custom utilities
│   ├── layout.tsx            # Metadata, fonts, ambient background
│   ├── opengraph-image.tsx   # Generated social preview (1200×630)
│   └── page.tsx              # Landing page sections
├── components/
│   ├── PasswordChecker.tsx   # Client-side checker + breach flow
│   └── icons.tsx             # Hand-built SVG icon set
├── lib/
│   ├── common-passwords.ts   # Common passwords + weak words
│   ├── format.ts             # Crack-time formatting
│   ├── score.ts              # Pure scoring engine
│   └── score.test.ts         # Vitest suite
├── scripts/
│   └── screenshot.mjs        # Playwright screenshot generator
├── docs/screenshots/         # README images
├── public/icon.svg
└── next.config.mjs           # Security headers + CSP
```

## 🔌 API

### `POST /api/breach`

Accepts a 5-character SHA-1 hex prefix and returns the HIBP range response
lazily cached for one hour.

```http
POST /api/breach
Content-Type: application/json

{ "prefix": "F3BBB" }
```

```http
200 OK
Content-Type: text/plain

003D68EB55068C33ACE09247EE4C639306B:3
...
```

Errors: `400` invalid prefix, `429` rate limited, `502` upstream unavailable.

> The in-memory rate limiter is per server instance. For a multi-instance
> deployment, swap it for Redis or Vercel KV.

## 🔐 Security notes

- **No password persistence.** There is no database and no request-body logging.
- **CSP + security headers** are configured in `next.config.mjs`.
- **Rate limiting** protects the proxy from abuse.
- **Input validation** rejects anything that is not a 5-character hex prefix.
- **Disclaimer:** PassGuard is an educational and personal-security tool. Use it
  on your own accounts. Breach data is never exhaustive.

## 🗺️ Roadmap

- [ ] Passphrase mode with wordlist-based entropy
- [ ] Batch CSV auditing (local-only)
- [ ] "Time to crack" presets (online throttled / offline GPU / supercomputer)
- [ ] PWA install + offline support
- [ ] Optional email breach check via HIBP account API (requires API key)
- [ ] Localized feedback strings

## 👤 About the builder

<p align="center">
  <img src="docs/screenshots/about.png" alt="About Sharat S Unnithan and his featured repositories" width="100%" />
</p>

PassGuard is designed and built by **[Sharat S Unnithan](https://github.com/SHARAT-S-UNNITHAN)** —
a final-year BCA student from Kerala, India, focused on cybersecurity, OSINT, and
web development. Explore more of his work on
[GitHub](https://github.com/SHARAT-S-UNNITHAN) and
[LinkedIn](https://www.linkedin.com/in/sharat-s-unnithan-b363852a7/).

## 🙌 Credits

- **Designed & built by [Sharat S Unnithan](https://github.com/SHARAT-S-UNNITHAN)**
- Breach data: **[Have I Been Pwned](https://haveibeenpwned.com)** by Troy Hunt —
  the Pwned Passwords range API makes privacy-preserving checks possible.
- Framework: [Next.js](https://nextjs.org) · UI: [Tailwind CSS](https://tailwindcss.com)
- Icons: hand-coded inline SVGs (no icon dependency)
- Screenshots: [Playwright](https://playwright.dev)
- Deployed on [Vercel](https://vercel.com)

If this project helped you, a ⭐ on the repository is appreciated.

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">
  <sub>Built with care for people who take their passwords seriously.</sub>
</div>
