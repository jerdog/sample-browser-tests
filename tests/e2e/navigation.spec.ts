import { test, expect } from '@playwright/test'

test.describe('NAV — Navigation & Categories', () => {
  test('NAV-01: clicking Laptops nav link loads the laptops category page', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('navigation', { name: /main navigation/i })
      .getByRole('link', { name: /^laptops$/i })
      .click()
    await expect(page).toHaveURL(/category=laptops/)
  })

  test('NAV-02: laptops category page shows laptop products', async ({ page }) => {
    // WILL FAIL — Bug #4: case-sensitive category filter returns 0 results
    // when filtering by slug 'laptops' but products have category 'Laptops'.
    await page.goto('/products?category=laptops')
    const count = page.getByTestId('product-card')
    await expect(count.first()).toBeVisible()
  })

  test('NAV-03: monitors category page handles empty state gracefully', async ({ page }) => {
    await page.goto('/products?category=monitors')
    // Should show "No products found" — not a blank/broken page
    await expect(page.getByText(/no products found/i)).toBeVisible()
  })

  test('NAV-04: product listing page has correct breadcrumb', async ({ page }) => {
    await page.goto('/products?category=laptops')
    const breadcrumb = page.getByRole('navigation', { name: /breadcrumb/i })
    await expect(breadcrumb).toContainText('Home')
    await expect(breadcrumb).toContainText('Laptops')
  })

  test('NAV-05: header shows cart item count badge after adding item', async ({ page }) => {
    await page.goto('/products/probook-15')
    await page.getByTestId('add-to-cart').click()
    await expect(page.getByTestId('cart-count')).toHaveText('1')
  })
})
