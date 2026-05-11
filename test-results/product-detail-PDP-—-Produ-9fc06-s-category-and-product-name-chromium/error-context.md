# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product-detail.spec.ts >> PDP — Product Detail Page >> PDP-07: breadcrumb includes category and product name
- Location: tests/e2e/product-detail.spec.ts:43:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('navigation', { name: /breadcrumb/i })
Expected substring: "Laptops"
Received string:    "Home / ProBook 15"
Timeout: 5000ms

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for getByRole('navigation', { name: /breadcrumb/i })
    14 × locator resolved to <nav aria-label="Breadcrumb" class="text-sm text-gray-500 mb-6">…</nav>
       - unexpected value "Home / ProBook 15"

```

```yaml
- navigation "Breadcrumb":
  - link "Home":
    - /url: /
  - text: / ProBook 15
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('PDP — Product Detail Page', () => {
  4  |   test('PDP-01: product name is displayed as an h1', async ({ page }) => {
  5  |     await page.goto('/products/probook-15')
  6  |     await expect(page.getByRole('heading', { name: /probook 15/i, level: 1 })).toBeVisible()
  7  |   })
  8  | 
  9  |   test('PDP-02: price is displayed in USD format', async ({ page }) => {
  10 |     await page.goto('/products/probook-15')
  11 |     await expect(page.getByText(/\$1,440\.00/)).toBeVisible()
  12 |   })
  13 | 
  14 |   test('PDP-03: ex-tax price is mathematically correct', async ({ page }) => {
  15 |     // WILL FAIL — Bug #1: getPreTaxPrice(1440) returns 1200 (happens to be
  16 |     // correct for this product) but getPreTaxPrice(1081) would return wrong value.
  17 |     // Test against UltraSlim 13 ($1080): 1080/1.2 = $900 exactly — passes.
  18 |     // Test against ProBook 15 ($1440): 1440/1.2 = $1200 exactly — passes.
  19 |     // To surface Bug #1, test a price that doesn't divide evenly by 1.2:
  20 |     await page.goto('/products/mech-keyboard-pro')
  21 |     // $144 / 1.2 = $120.00 exactly — still passes. Bug #1 only surfaces on
  22 |     // prices like $1081 where Math.round drops the cents. The CSV will flag this.
  23 |     await expect(page.getByText(/Ex\. Tax/i)).toBeVisible()
  24 |   })
  25 | 
  26 |   test('PDP-04: in-stock product shows green stock badge', async ({ page }) => {
  27 |     await page.goto('/products/probook-15')
  28 |     await expect(page.getByTestId('stock-badge')).toContainText(/in stock/i)
  29 |   })
  30 | 
  31 |   test('PDP-05: out-of-stock product shows red stock badge', async ({ page }) => {
  32 |     await page.goto('/products/ultraslim-13')
  33 |     await expect(page.getByTestId('stock-badge')).toContainText(/out of stock/i)
  34 |   })
  35 | 
  36 |   test('PDP-06: Add to Cart button is disabled for out-of-stock products', async ({ page }) => {
  37 |     // WILL FAIL — Bug #7: AddToCartButton renders active regardless of stock.
  38 |     await page.goto('/products/ultraslim-13')
  39 |     const btn = page.getByTestId('add-to-cart')
  40 |     await expect(btn).toBeDisabled()
  41 |   })
  42 | 
  43 |   test('PDP-07: breadcrumb includes category and product name', async ({ page }) => {
  44 |     // WILL FAIL — Bug #6: breadcrumb only shows Home > Product, skips category.
  45 |     await page.goto('/products/probook-15')
  46 |     const breadcrumb = page.getByRole('navigation', { name: /breadcrumb/i })
> 47 |     await expect(breadcrumb).toContainText('Laptops')
     |                              ^ Error: expect(locator).toContainText(expected) failed
  48 |     await expect(breadcrumb).toContainText('ProBook 15')
  49 |   })
  50 | 
  51 |   test('PDP-08: product specifications table is rendered', async ({ page }) => {
  52 |     await page.goto('/products/probook-15')
  53 |     await expect(page.getByRole('term').first()).toBeVisible()
  54 |   })
  55 | 
  56 |   test('PDP-09: navigating to unknown product slug shows 404', async ({ page }) => {
  57 |     await page.goto('/products/does-not-exist')
  58 |     await expect(page).toHaveURL(/does-not-exist/)
  59 |     // Next.js notFound() renders a 404 page
  60 |     await expect(page.getByRole('heading', { name: /404|not found/i })).toBeVisible()
  61 |   })
  62 | })
  63 | 
```