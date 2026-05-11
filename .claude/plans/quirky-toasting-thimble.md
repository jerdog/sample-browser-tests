# /run-tests Execution Plan — TechStore Next.js

## Context

The user invoked `/run-tests` against the TechStore sample-browser-tests project. This is a structured 6-phase QA cycle: parse the test plan CSV, run unit tests with coverage, run Playwright E2E tests, produce a regression report, review code quality, and deliver an executive summary. The codebase is intentionally seeded with 8 documented bugs; the test suite exercises all of them.

---

## Pre-flight Knowledge (from exploration)

### Test suite: 32 CSV test cases
| Suite | Count |
|---|---|
| Homepage | 7 (HP-01–07) |
| Navigation | 5 (NAV-01–05) |
| Product Detail | 9 (PDP-01–09) |
| Cart | 6 (CART-01–06) |
| Footer | 5 (FTR-01–05) |

Priority: Critical=2, High=17, Medium=10, Low=3
No rows have both `playwright_test` and `unit_test` empty — all have at least E2E coverage.

### Known bugs (pre-seeded — will be confirmed by tests)
| Bug | Location | Expected test failure |
|---|---|---|
| #1 `getPreTaxPrice` drops cents (no `/100` round) | `src/lib/products.ts:9` | PDP-03 (E2E), products.test.ts > getPreTaxPrice |
| #2 Monitors category has 0 products | `src/lib/products.ts:45` | NAV-03 passes (empty state expected), but UX gap |
| #3 Out-of-stock UltraSlim 13 is `featured:true` | `src/lib/products.ts:66` | HP-06 E2E |
| #4 `getProductsByCategory` is case-sensitive | `src/lib/products.ts:89` | NAV-02 E2E + unit |
| #5 `getCartTotal` ignores quantity multiplier | `src/lib/cart.ts:38` | CART-04 E2E + unit |
| #6 Breadcrumb skips category level | `src/app/products/[slug]/page.tsx` | PDP-07 E2E |
| #7 `AddToCartButton` never disabled for out-of-stock | `src/components/AddToCartButton.tsx` | PDP-06 E2E (Critical) |
| #8 `/about` route missing | `src/components/Footer.tsx` | FTR-03 E2E (High) |

---

## Execution Phases

### Phase 1 — Load test plan
- Read and parse `test-cases.csv`
- Print summary table: count by suite, count by priority
- Flag any rows with both columns empty (expected: none)

### Phase 2 — Unit tests
Command: `npm run test:unit -- --coverage 2>&1`
- Narrate each test file as it starts
- Expected failures:
  - `products.test.ts > getProductsByCategory` — Bug #4 case-sensitive filter
  - `products.test.ts > getPreTaxPrice` — Bug #1 (if test uses edge-case prices)
  - `cart.test.ts > getCartTotal` — Bug #5 quantity ignored
- Read `src/lib/products.ts` and `src/lib/cart.ts` to explain uncovered branches after run
- Coverage threshold is 80% branch for `src/lib/` — report any files below

### Phase 3 — E2E tests
Command: `npm run test:e2e -- --reporter=list 2>&1`
- Playwright spins up `npm run dev` automatically (configured in `playwright.config.ts`)
- Expected failures (with CSV cross-reference):
  - HP-06 → Bug #3 (out-of-stock featured product)
  - NAV-02 → Bug #4 (case-sensitive category filter)
  - PDP-03 → Bug #1 (ex-tax rounding)
  - PDP-06 → Bug #7 **Critical** (button not disabled)
  - PDP-07 → Bug #6 (breadcrumb missing category)
  - CART-04 → Bug #5 **Critical** (total ignores quantity)
  - FTR-03 → Bug #8 (missing /about route)
- For each failure: show assertion error, cite CSV expected_result, identify file:line root cause

### Phase 4 — Regression report
Combine all failures into prioritized table:
- Critical: PDP-06 (Bug #7), CART-04 (Bug #5)
- High: FTR-03 (Bug #8), NAV-02 (Bug #4), HP-06 (Bug #3)
- Medium/Low: PDP-07 (Bug #6), PDP-03 (Bug #1)
- Untested regressions: Bug #2 (Monitors empty category — no test explicitly validates product count in monitors)

### Phase 5 — Code quality review
Command: `npx tsc --noEmit 2>&1`
Source files to review:
- `src/lib/products.ts` — Bugs #1, #2, #3, #4
- `src/lib/cart.ts` — Bug #5
- `src/components/AddToCartButton.tsx` — Bug #7
- `src/components/Footer.tsx` — Bug #8
- `src/app/products/[slug]/page.tsx` — Bug #6

Look for: `// BUG` comments, logic errors, missing disabled states, missing aria attributes, missing React key props, data consistency issues.

### Phase 6 — Executive summary
Deliver:
- Pass/fail counts for both unit and E2E suites
- Coverage percentages from unit run
- Confirmed bugs by CSV ID vs. code-review-only bugs by file:line
- "Fix now" numbered list with exact code change for each Critical/High item
- "New tests to write" list targeting uncovered branches

---

## Critical files
- `test-cases.csv` — source of truth for all test IDs
- `src/lib/products.ts` — contains Bugs #1–4
- `src/lib/cart.ts` — contains Bug #5
- `src/components/AddToCartButton.tsx` — Bug #7
- `src/components/Footer.tsx` — Bug #8
- `src/app/products/[slug]/page.tsx` — Bug #6
- `tests/unit/products.test.ts` — unit assertions for lib/products
- `tests/unit/cart.test.ts` — unit assertions for lib/cart
- `tests/e2e/*.spec.ts` — 5 Playwright spec files

## Verification
End-to-end verification is the test run itself. The final regression report serves as the acceptance criterion — all 8 pre-seeded bugs should appear in either the unit, E2E, or code-review findings sections.
