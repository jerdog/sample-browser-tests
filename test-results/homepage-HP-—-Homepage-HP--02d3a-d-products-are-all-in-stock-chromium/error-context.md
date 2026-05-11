# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: homepage.spec.ts >> HP — Homepage >> HP-06: featured products are all in stock
- Location: tests/e2e/homepage.spec.ts:36:7

# Error details

```
Error: expect(locator).not.toBeVisible() failed

Locator:  getByTestId('product-card').nth(1).getByText(/out of stock/i)
Expected: not visible
Received: visible
Timeout:  5000ms

Call log:
  - Expect "not toBeVisible" with timeout 5000ms
  - waiting for getByTestId('product-card').nth(1).getByText(/out of stock/i)
    14 × locator resolved to <span class="text-xs font-medium text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Out of Stock</span>
       - unexpected value "visible"

```

```yaml
- text: Out of Stock
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('HP — Homepage', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/')
  6  |   })
  7  | 
  8  |   test('HP-01: page title contains store brand name', async ({ page }) => {
  9  |     await expect(page).toHaveTitle(/TechStore/)
  10 |   })
  11 | 
  12 |   test('HP-02: hero heading is visible', async ({ page }) => {
  13 |     await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  14 |   })
  15 | 
  16 |   test('HP-03: hero CTA links to /products', async ({ page }) => {
  17 |     const cta = page.getByRole('link', { name: /shop all products/i })
  18 |     await expect(cta).toBeVisible()
  19 |     await expect(cta).toHaveAttribute('href', '/products')
  20 |   })
  21 | 
  22 |   test('HP-04: all four category tiles are present', async ({ page }) => {
  23 |     const section = page.getByRole('heading', { name: /shop by category/i })
  24 |     await expect(section).toBeVisible()
  25 |     await expect(page.getByRole('link', { name: /laptops/i }).first()).toBeVisible()
  26 |     await expect(page.getByRole('link', { name: /desktops/i }).first()).toBeVisible()
  27 |     await expect(page.getByRole('link', { name: /accessories/i }).first()).toBeVisible()
  28 |     await expect(page.getByRole('link', { name: /monitors/i }).first()).toBeVisible()
  29 |   })
  30 | 
  31 |   test('HP-05: featured products section renders at least one card', async ({ page }) => {
  32 |     const cards = page.getByTestId('product-card')
  33 |     await expect(cards.first()).toBeVisible()
  34 |   })
  35 | 
  36 |   test('HP-06: featured products are all in stock', async ({ page }) => {
  37 |     // WILL FAIL — Bug #3: UltraSlim 13 is out-of-stock but featured.
  38 |     const cards = page.getByTestId('product-card')
  39 |     const count = await cards.count()
  40 |     for (let i = 0; i < count; i++) {
> 41 |       await expect(cards.nth(i).getByText(/out of stock/i)).not.toBeVisible()
     |                                                                 ^ Error: expect(locator).not.toBeVisible() failed
  42 |     }
  43 |   })
  44 | 
  45 |   test('HP-07: logo click returns to homepage', async ({ page }) => {
  46 |     await page.goto('/products')
  47 |     await page.getByRole('link', { name: /techstore home/i }).click()
  48 |     await expect(page).toHaveURL('/')
  49 |   })
  50 | })
  51 | 
```