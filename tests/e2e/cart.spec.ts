import { test, expect } from '@playwright/test'

test.describe('CART — Shopping Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => localStorage.removeItem('techstore-cart'))
  })

  test('CART-01: empty cart page shows empty state message', async ({ page }) => {
    await page.goto('/cart')
    await expect(page.getByRole('heading', { name: /your cart is empty/i })).toBeVisible()
  })

  test('CART-02: adding a product updates cart count in header', async ({ page }) => {
    await page.goto('/products/probook-15')
    await page.getByTestId('add-to-cart').click()
    await expect(page.getByTestId('cart-count')).toHaveText('1')
  })

  test('CART-03: cart page shows added product', async ({ page }) => {
    await page.goto('/products/probook-15')
    await page.getByTestId('add-to-cart').click()
    await page.getByRole('link', { name: /^cart/i }).click()
    await expect(page.getByTestId('cart-item')).toHaveCount(1)
    await expect(page.getByText('ProBook 15')).toBeVisible()
  })

  test('CART-04: cart total reflects correct quantity multiplication', async ({ page }) => {
    // WILL FAIL — Bug #5: getCartTotal ignores quantity.
    // Adding 2x ProBook 15 ($1440 each) should show $2,880 total.
    await page.goto('/products/probook-15')
    await page.getByTestId('add-to-cart').click()
    await page.getByRole('link', { name: /^cart/i }).click()
    // Increase quantity to 2
    await page.getByRole('button', { name: /increase quantity/i }).click()
    await expect(page.getByTestId('order-total')).toHaveText('$2,880.00')
  })

  test('CART-05: removing an item from cart empties the cart', async ({ page }) => {
    await page.goto('/products/probook-15')
    await page.getByTestId('add-to-cart').click()
    await page.getByRole('link', { name: /^cart/i }).click()
    await page.getByRole('button', { name: /remove probook 15/i }).click()
    await expect(page.getByRole('heading', { name: /your cart is empty/i })).toBeVisible()
  })

  test('CART-06: item subtotal on cart page reflects quantity', async ({ page }) => {
    await page.goto('/products/probook-15')
    await page.getByTestId('add-to-cart').click()
    await page.getByRole('link', { name: /^cart/i }).click()
    // Quantity 1 subtotal should be $1,440.00
    await expect(page.getByTestId('item-subtotal').first()).toHaveText('$1,440.00')
  })
})
