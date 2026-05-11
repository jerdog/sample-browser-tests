# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> CART — Shopping Cart >> CART-04: cart total reflects correct quantity multiplication
- Location: tests/e2e/cart.spec.ts:28:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByTestId('order-total')
Expected: "$2,880.00"
Received: "$1,440.00"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for getByTestId('order-total')
    14 × locator resolved to <span data-testid="order-total">$1,440.00</span>
       - unexpected value "$1,440.00"

```

```yaml
- text: $1,440.00
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('CART — Shopping Cart', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/')
  6  |     await page.evaluate(() => localStorage.removeItem('techstore-cart'))
  7  |   })
  8  | 
  9  |   test('CART-01: empty cart page shows empty state message', async ({ page }) => {
  10 |     await page.goto('/cart')
  11 |     await expect(page.getByRole('heading', { name: /your cart is empty/i })).toBeVisible()
  12 |   })
  13 | 
  14 |   test('CART-02: adding a product updates cart count in header', async ({ page }) => {
  15 |     await page.goto('/products/probook-15')
  16 |     await page.getByTestId('add-to-cart').click()
  17 |     await expect(page.getByTestId('cart-count')).toHaveText('1')
  18 |   })
  19 | 
  20 |   test('CART-03: cart page shows added product', async ({ page }) => {
  21 |     await page.goto('/products/probook-15')
  22 |     await page.getByTestId('add-to-cart').click()
  23 |     await page.getByRole('link', { name: /^cart/i }).click()
  24 |     await expect(page.getByTestId('cart-item')).toHaveCount(1)
  25 |     await expect(page.getByText('ProBook 15')).toBeVisible()
  26 |   })
  27 | 
  28 |   test('CART-04: cart total reflects correct quantity multiplication', async ({ page }) => {
  29 |     // WILL FAIL — Bug #5: getCartTotal ignores quantity.
  30 |     // Adding 2x ProBook 15 ($1440 each) should show $2,880 total.
  31 |     await page.goto('/products/probook-15')
  32 |     await page.getByTestId('add-to-cart').click()
  33 |     await page.getByRole('link', { name: /^cart/i }).click()
  34 |     // Increase quantity to 2
  35 |     await page.getByRole('button', { name: /increase quantity/i }).click()
> 36 |     await expect(page.getByTestId('order-total')).toHaveText('$2,880.00')
     |                                                   ^ Error: expect(locator).toHaveText(expected) failed
  37 |   })
  38 | 
  39 |   test('CART-05: removing an item from cart empties the cart', async ({ page }) => {
  40 |     await page.goto('/products/probook-15')
  41 |     await page.getByTestId('add-to-cart').click()
  42 |     await page.getByRole('link', { name: /^cart/i }).click()
  43 |     await page.getByRole('button', { name: /remove probook 15/i }).click()
  44 |     await expect(page.getByRole('heading', { name: /your cart is empty/i })).toBeVisible()
  45 |   })
  46 | 
  47 |   test('CART-06: item subtotal on cart page reflects quantity', async ({ page }) => {
  48 |     await page.goto('/products/probook-15')
  49 |     await page.getByTestId('add-to-cart').click()
  50 |     await page.getByRole('link', { name: /^cart/i }).click()
  51 |     // Quantity 1 subtotal should be $1,440.00
  52 |     await expect(page.getByTestId('item-subtotal').first()).toHaveText('$1,440.00')
  53 |   })
  54 | })
  55 | 
```