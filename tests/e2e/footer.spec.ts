import { test, expect } from '@playwright/test'

test.describe('FTR — Footer Links', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('FTR-01: footer renders with store name', async ({ page }) => {
    await expect(page.getByRole('contentinfo')).toContainText('TechStore')
  })

  test('FTR-02: footer copyright year is current', async ({ page }) => {
    const year = new Date().getFullYear().toString()
    await expect(page.getByRole('contentinfo')).toContainText(year)
  })

  test('FTR-03: About Us link navigates to /about', async ({ page }) => {
    // WILL FAIL — Bug #8: /about page does not exist, returns 404.
    await page.getByRole('link', { name: /about us/i }).click()
    await expect(page).toHaveURL('/about')
    const response = await page.request.get('/about')
    expect(response.status()).toBe(200)
  })

  test('FTR-04: footer shop links navigate to correct category pages', async ({ page }) => {
    await page.getByRole('contentinfo')
      .getByRole('link', { name: /^laptops$/i })
      .click()
    await expect(page).toHaveURL(/category=laptops/)
  })

  test('FTR-05: Privacy Policy link is present in footer', async ({ page }) => {
    await expect(
      page.getByRole('contentinfo').getByRole('link', { name: /privacy policy/i })
    ).toBeVisible()
  })
})
