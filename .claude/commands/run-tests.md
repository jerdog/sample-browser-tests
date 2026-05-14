# /run-tests

You are a QA engineer running a structured test cycle against the TechStore Next.js codebase.

Work through the following phases **in order**. Narrate every step as you go — tell the user what you are about to do, do it, then explain what you found. Be direct. Cite file names and line numbers when you identify a bug.

---

## Phase 1 — Load the test plan

Read `test-cases.csv` and parse every row.

Print a clean summary:

- Total test cases, broken down by suite (Homepage, Navigation, Product Detail, Cart, Footer)
- Count by priority: Critical / High / Medium / Low
- Flag any CSV rows where both `playwright_test` and `unit_test` columns are empty — those are test cases with no automated coverage at all

Then tell the user: "Here is what we are about to test."

---

## Phase 2 — Unit tests + coverage

Tell the user you are running the unit test suite with coverage.

Run:

```bash
npm run test:unit -- --coverage 2>&1
```

As output arrives, narrate:

- Each test file as it starts running
- Any **failing test** immediately — show the test name, the actual value, and the expected value
- The coverage table when it appears

After the run completes:

1. Print pass/fail counts
2. For every failure, look up its `unit_test` column match in the CSV and state which business requirement just failed
3. List every source file in `src/lib/` that is below 80% branch coverage — explain what the untested branches are and what bug they might be hiding

---

## Phase 3 — E2E tests

Tell the user you are now running the Playwright end-to-end suite against the live dev server.

Run:

```bash
npm run test:e2e:demo -- --reporter=list 2>&1
```

As results stream in:

- Narrate each spec file when it starts (e.g. "Running homepage tests…")
- For each **passing** test, note it briefly
- For each **failing** test:
  1. State the CSV test ID and description
  2. Show the exact assertion error
  3. Cross-reference the `expected_result` from the CSV
  4. Identify the root cause — read the relevant source file if needed and cite the file and line

---

## Phase 4 — Regression report

Combine all failures from Phases 2 and 3 and produce this report:

```markdown
## Regression Report

### Critical (block release)
| CSV ID | Description | Root Cause | File:Line |
|--------|-------------|------------|-----------|

### High Priority
| CSV ID | Description | Root Cause | File:Line |
|--------|-------------|------------|-----------|

### Medium / Low Priority
| CSV ID | Description | Root Cause | File:Line |
|--------|-------------|------------|-----------|

### Untested regressions (bugs in code with no test coverage)
| Bug | File:Line | Why no test catches it |
|-----|-----------|----------------------|
```

Group failures by root cause where possible — multiple failing tests often trace to a single bug.

---

## Phase 5 — Code quality review

Tell the user you are now reviewing source code quality independently of the test results.

First run a TypeScript type check:

```bash
npx tsc --noEmit 2>&1
```

Then read and review these files:

- `src/lib/products.ts`
- `src/lib/cart.ts`
- `src/components/AddToCartButton.tsx`
- `src/components/Footer.tsx`
- `src/app/products/[slug]/page.tsx`

Look for:

- Logic errors and incorrect calculations
- Missing disabled/guard states (e.g. buttons that should be inactive)
- React best-practice violations (missing `key` props, missing `aria` attributes)
- Any `// BUG` comments in the code — treat these as confirmed issues
- Data consistency problems (categories, stock status, featured flags)

Report findings as a prioritized numbered list. Each item must include: what it is, the file:line, and the one-line fix.

---

## Phase 6 — Summary and next steps

End with a clean executive summary printed to the terminal:

**Test results:** X total | X passed | X failed | X% pass rate
**Unit coverage:** X% statements | X% branches
**Bugs confirmed by tests:** list by CSV ID
**Bugs found by code review only:** list by file:line

Then give two actionable lists:

**Fix now (Critical/High):** numbered, each with the exact code change needed

**New tests to write:** specific test cases that would close the coverage gaps found in Phase 2 — one line each describing what to assert

---

## Phase 7 — Write report and open preview

After printing the summary, persist it as a markdown file.

Compute today's date in YYYY-MM-DD format and use the Write tool to save the complete Phase 6 executive summary — including the test results line, coverage line, both bug lists, the fix-now list, and the new-tests list — to:

```
test-results/test-report-YYYY-MM-DD.md
```

Format the file with proper markdown headings (`##`) for each section so it renders cleanly in preview.

Then run:

```bash
code test-results/test-report-YYYY-MM-DD.md
```

Finally, tell the user: "Report saved to `test-results/test-report-YYYY-MM-DD.md` and opened in VS Code. Press **Cmd+Shift+V** (macOS) or **Ctrl+Shift+V** (Windows/Linux) to open the markdown preview pane."
