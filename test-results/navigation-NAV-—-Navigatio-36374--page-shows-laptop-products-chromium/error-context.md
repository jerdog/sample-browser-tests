# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.ts >> NAV — Navigation & Categories >> NAV-02: laptops category page shows laptop products
- Location: tests/e2e/navigation.spec.ts:12:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('product-card').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByTestId('product-card').first()

```

```yaml
- banner:
  - link "TechStore home":
    - /url: /
    - text: TechStore
  - navigation "Main navigation":
    - list:
      - listitem:
        - link "Laptops":
          - /url: /products?category=laptops
      - listitem:
        - link "Desktops":
          - /url: /products?category=desktops
      - listitem:
        - link "Accessories":
          - /url: /products?category=accessories
      - listitem:
        - link "Monitors":
          - /url: /products?category=monitors
  - link "Cart, 0 items":
    - /url: /cart
    - text: 🛒
- main:
  - navigation "Breadcrumb":
    - link "Home":
      - /url: /
    - text: / Laptops
  - complementary:
    - heading "Categories" [level=3]
    - list:
      - listitem:
        - link "All":
          - /url: /products
      - listitem:
        - link "Laptops":
          - /url: /products?category=laptops
      - listitem:
        - link "Desktops":
          - /url: /products?category=desktops
      - listitem:
        - link "Accessories":
          - /url: /products?category=accessories
      - listitem:
        - link "Monitors":
          - /url: /products?category=monitors
  - paragraph: 0 products found
  - paragraph: No products found
  - link "Browse all products":
    - /url: /products
- contentinfo:
  - paragraph: TechStore
  - paragraph: Premium electronics with expert support and fast, free shipping on orders over $500.
  - paragraph: Shop
  - list:
    - listitem:
      - link "Laptops":
        - /url: /products?category=laptops
    - listitem:
      - link "Desktops":
        - /url: /products?category=desktops
    - listitem:
      - link "Accessories":
        - /url: /products?category=accessories
  - paragraph: Company
  - list:
    - listitem:
      - link "About Us":
        - /url: /about
    - listitem:
      - link "Contact":
        - /url: /contact
    - listitem:
      - link "Careers":
        - /url: /careers
  - paragraph: Support
  - list:
    - listitem:
      - link "Shipping Policy":
        - /url: /shipping
    - listitem:
      - link "Returns":
        - /url: /returns
    - listitem:
      - link "Privacy Policy":
        - /url: /privacy
  - text: © 2026 TechStore Inc. All rights reserved. Built with Next.js
- alert
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('NAV — Navigation & Categories', () => {
  4  |   test('NAV-01: clicking Laptops nav link loads the laptops category page', async ({ page }) => {
  5  |     await page.goto('/')
  6  |     await page.getByRole('navigation', { name: /main navigation/i })
  7  |       .getByRole('link', { name: /^laptops$/i })
  8  |       .click()
  9  |     await expect(page).toHaveURL(/category=laptops/)
  10 |   })
  11 | 
  12 |   test('NAV-02: laptops category page shows laptop products', async ({ page }) => {
  13 |     // WILL FAIL — Bug #4: case-sensitive category filter returns 0 results
  14 |     // when filtering by slug 'laptops' but products have category 'Laptops'.
  15 |     await page.goto('/products?category=laptops')
  16 |     const count = page.getByTestId('product-card')
> 17 |     await expect(count.first()).toBeVisible()
     |                                 ^ Error: expect(locator).toBeVisible() failed
  18 |   })
  19 | 
  20 |   test('NAV-03: monitors category page handles empty state gracefully', async ({ page }) => {
  21 |     await page.goto('/products?category=monitors')
  22 |     // Should show "No products found" — not a blank/broken page
  23 |     await expect(page.getByText(/no products found/i)).toBeVisible()
  24 |   })
  25 | 
  26 |   test('NAV-04: product listing page has correct breadcrumb', async ({ page }) => {
  27 |     await page.goto('/products?category=laptops')
  28 |     const breadcrumb = page.getByRole('navigation', { name: /breadcrumb/i })
  29 |     await expect(breadcrumb).toContainText('Home')
  30 |     await expect(breadcrumb).toContainText('Laptops')
  31 |   })
  32 | 
  33 |   test('NAV-05: header shows cart item count badge after adding item', async ({ page }) => {
  34 |     await page.goto('/products/probook-15')
  35 |     await page.getByTestId('add-to-cart').click()
  36 |     await expect(page.getByTestId('cart-count')).toHaveText('1')
  37 |   })
  38 | })
  39 | 
```