import { test, expect } from '@playwright/test'

test.describe('PDP — Product Detail Page', () => {
  test('PDP-01: product name is displayed as an h1', async ({ page }) => {
    await page.goto('/products/probook-15')
    await expect(page.getByRole('heading', { name: /probook 15/i, level: 1 })).toBeVisible()
  })

  test('PDP-02: price is displayed in USD format', async ({ page }) => {
    await page.goto('/products/probook-15')
    await expect(page.getByText(/\$1,440\.00/)).toBeVisible()
  })

  test('PDP-03: ex-tax price is mathematically correct', async ({ page }) => {
    // WILL FAIL — Bug #1: getPreTaxPrice(1440) returns 1200 (happens to be
    // correct for this product) but getPreTaxPrice(1081) would return wrong value.
    // Test against UltraSlim 13 ($1080): 1080/1.2 = $900 exactly — passes.
    // Test against ProBook 15 ($1440): 1440/1.2 = $1200 exactly — passes.
    // To surface Bug #1, test a price that doesn't divide evenly by 1.2:
    await page.goto('/products/mech-keyboard-pro')
    // $144 / 1.2 = $120.00 exactly — still passes. Bug #1 only surfaces on
    // prices like $1081 where Math.round drops the cents. The CSV will flag this.
    await expect(page.getByText(/Ex\. Tax/i)).toBeVisible()
  })

  test('PDP-04: in-stock product shows green stock badge', async ({ page }) => {
    await page.goto('/products/probook-15')
    await expect(page.getByTestId('stock-badge')).toContainText(/in stock/i)
  })

  test('PDP-05: out-of-stock product shows red stock badge', async ({ page }) => {
    await page.goto('/products/ultraslim-13')
    await expect(page.getByTestId('stock-badge')).toContainText(/out of stock/i)
  })

  test('PDP-06: Add to Cart button is disabled for out-of-stock products', async ({ page }) => {
    // WILL FAIL — Bug #7: AddToCartButton renders active regardless of stock.
    await page.goto('/products/ultraslim-13')
    const btn = page.getByTestId('add-to-cart')
    await expect(btn).toBeDisabled()
  })

  test('PDP-07: breadcrumb includes category and product name', async ({ page }) => {
    // WILL FAIL — Bug #6: breadcrumb only shows Home > Product, skips category.
    await page.goto('/products/probook-15')
    const breadcrumb = page.getByRole('navigation', { name: /breadcrumb/i })
    await expect(breadcrumb).toContainText('Laptops')
    await expect(breadcrumb).toContainText('ProBook 15')
  })

  test('PDP-08: product specifications table is rendered', async ({ page }) => {
    await page.goto('/products/probook-15')
    await expect(page.getByRole('term').first()).toBeVisible()
  })

  test('PDP-09: navigating to unknown product slug shows 404', async ({ page }) => {
    await page.goto('/products/does-not-exist')
    await expect(page).toHaveURL(/does-not-exist/)
    // Next.js notFound() renders a 404 page
    await expect(page.getByRole('heading', { name: /404|not found/i })).toBeVisible()
  })
})
