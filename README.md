# TechStore — Claude Code Testing Demo

A purposely-imperfect Next.js e-commerce storefront used to demonstrate how Claude Code can execute an existing test plan, identify regressions, review code quality, and recommend improvements — all from a single command.

---

## Purpose

This project shows three things a real engineering team does every sprint:

1. **Run pre-written tests** — a `test-cases.csv` defines 32 test cases across 5 suites. Claude reads it, maps each case to a Playwright E2E test or Jest unit test, and executes them.
2. **Find regressions** — 8 hidden bugs are seeded across the codebase. Some are caught by existing tests, some are only visible through code review. Claude surfaces both.
3. **Assess coverage** — intentional gaps in the unit test suite leave certain code paths untested. Claude identifies them and recommends the specific tests needed to close the gaps.

---

## Project structure

```
├── src/
│   ├── app/                  # Next.js pages (homepage, products, cart)
│   ├── components/           # Header, Footer, ProductCard, AddToCartButton
│   ├── context/              # CartContext (React state)
│   ├── lib/
│   │   ├── products.ts       # Product data + utility functions
│   │   └── cart.ts           # Cart logic
│   └── types/                # Shared TypeScript interfaces
├── tests/
│   ├── unit/                 # Jest unit tests (products, cart)
│   └── e2e/                  # Playwright E2E tests (5 spec files)
├── test-cases.csv            # The pre-written test plan Claude reads
└── .claude/commands/
    └── run-tests.md          # The /run-tests Claude Code skill
```

---

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers (first time only)

```bash
npx playwright install chromium
```

### 3. Start the dev server

```bash
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

---

## Running tests manually

| Command | What it does |
|---------|-------------|
| `npm run test:unit` | Jest unit tests only |
| `npm run test:unit -- --coverage` | Unit tests + coverage report |
| `npm run test:e2e` | Playwright E2E tests, headless (starts dev server automatically) |
| `npm run test:e2e:demo` | Playwright E2E tests, **headed + sequential** — single visible browser window with 500 ms slowMo; use this for live demos |
| `npm run test:e2e:ui` | Playwright with interactive UI |

---

## Running the full demo with Claude Code

Open this project in Claude Code, then type:

```
/run-tests
```

Claude will:
1. Parse `test-cases.csv` and summarize the test plan
2. Run Jest unit tests with coverage and narrate results
3. Run Playwright E2E tests in a **visible browser window** and narrate results
4. Produce a regression report tracing each failure to its root cause
5. Review source code quality independently of the test output
6. Recommend fixes and new tests ordered by priority

> **Tip:** The E2E phase opens a real Chromium window and steps through the app with a 500 ms pause between actions so the audience can follow along. Tests run sequentially (one browser window) for clarity.

---

## The hidden bugs

Eight bugs are seeded in the codebase. They range from Critical UX issues to low-severity code quality problems. All are documented with `// BUG #N` comments in the source files — but Claude is expected to find them through test failures and code review, not by reading the comments first.

| # | Location | Type | Severity |
|---|----------|------|----------|
| 1 | `src/lib/products.ts` — `getPreTaxPrice` | Logic (rounding) | Medium |
| 2 | `src/lib/products.ts` — CATEGORIES | Data (empty category in nav) | Medium |
| 3 | `src/lib/products.ts` — PRODUCTS | Data (out-of-stock item featured) | High |
| 4 | `src/lib/products.ts` — `getProductsByCategory` | Logic (case-sensitive filter) | High |
| 5 | `src/lib/cart.ts` — `getCartTotal` | Logic (ignores quantity) | Critical |
| 6 | `src/app/products/[slug]/page.tsx` | UX (breadcrumb missing category) | Medium |
| 7 | `src/components/AddToCartButton.tsx` | UX (enabled on out-of-stock) | Critical |
| 8 | `src/components/Footer.tsx` | Content (broken About Us link) | High |

---

## Test coverage map

`test-cases.csv` maps each of the 32 test cases to the Playwright spec and/or Jest test that covers it. Cases with no automated test in either column represent intentional coverage gaps — Claude will flag these in Phase 2 of `/run-tests`.
