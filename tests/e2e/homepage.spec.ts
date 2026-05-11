import { test, expect } from '@playwright/test'

test.describe('HP — Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('HP-01: page title contains store brand name', async ({ page }) => {
    await expect(page).toHaveTitle(/TechStore/)
  })

  test('HP-02: hero heading is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('HP-03: hero CTA links to /products', async ({ page }) => {
    const cta = page.getByRole('link', { name: /shop all products/i })
    await expect(cta).toBeVisible()
    await expect(cta).toHaveAttribute('href', '/products')
  })

  test('HP-04: all four category tiles are present', async ({ page }) => {
    const section = page.getByRole('heading', { name: /shop by category/i })
    await expect(section).toBeVisible()
    await expect(page.getByRole('link', { name: /laptops/i }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /desktops/i }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /accessories/i }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /monitors/i }).first()).toBeVisible()
  })

  test('HP-05: featured products section renders at least one card', async ({ page }) => {
    const cards = page.getByTestId('product-card')
    await expect(cards.first()).toBeVisible()
  })

  test('HP-06: featured products are all in stock', async ({ page }) => {
    // WILL FAIL — Bug #3: UltraSlim 13 is out-of-stock but featured.
    const cards = page.getByTestId('product-card')
    const count = await cards.count()
    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i).getByText(/out of stock/i)).not.toBeVisible()
    }
  })

  test('HP-07: logo click returns to homepage', async ({ page }) => {
    await page.goto('/products')
    await page.getByRole('link', { name: /techstore home/i }).click()
    await expect(page).toHaveURL('/')
  })
})
